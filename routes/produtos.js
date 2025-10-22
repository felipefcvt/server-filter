import express from "express";
import db from "../db.js";

const router = express.Router();

// ➕ Criar produto
router.post("/", (req, res) => {
    const { nome, cor, formato, categoria, preco } = req.body;

    if (!nome || preco == null) {
        return res.status(400).json({ erro: "Nome e preço são obrigatórios." });
    }

    const stmt = db.prepare(`
        INSERT INTO produtos (nome, cor, formato, categoria, preco)
        VALUES (?, ?, ?, ?, ?)
    `);
    const result = stmt.run(nome, cor, formato, categoria, preco);

    res.status(201).json({
        id: result.lastInsertRowid,
        nome,
        cor,
        formato,
        categoria,
        preco,
    });
});

// 🔍 Buscar com filtros e paginação
router.get("/", (req, res) => {
    const { nome, cor, formato, categoria, precoMin, precoMax, page = 1, limit = 5 } = req.query;

    const conditions = [];
    const params = [];

    if (nome) {
        conditions.push("LOWER(nome) LIKE ?");
        params.push(`%${nome.toLowerCase()}%`);
    }
    if (cor) {
        conditions.push("cor = ?");
        params.push(cor);
    }
    if (formato) {
        conditions.push("formato = ?");
        params.push(formato);
    }
    if (categoria) {
        conditions.push("categoria = ?");
        params.push(categoria);
    }
    if (precoMin) {
        conditions.push("preco >= ?");
        params.push(parseFloat(precoMin));
    }
    if (precoMax) {
        conditions.push("preco <= ?");
        params.push(parseFloat(precoMax));
    }

    const whereClause = conditions.length ? "WHERE " + conditions.join(" AND ") : "";

    const pagina = parseInt(page);
    const limite = parseInt(limit);
    const offset = (pagina - 1) * limite;

    const totalStmt = db.prepare(`SELECT COUNT(*) as total FROM produtos ${whereClause}`);
    const { total } = totalStmt.get(...params);

    const stmt = db.prepare(`
        SELECT * FROM produtos
                          ${whereClause}
        ORDER BY id DESC
            LIMIT ? OFFSET ?
    `);

    const resultados = stmt.all(...params, limite, offset);

    res.json({
        pagina,
        limite,
        total,
        totalPaginas: Math.ceil(total / limite),
        resultados,
    });
});

// 🗑️ Deletar todos
router.delete("/", (req, res) => {
    db.prepare("DELETE FROM produtos").run();
    res.json({ mensagem: "Todos os produtos foram removidos." });
});

export default router;
