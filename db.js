import Database from "better-sqlite3";

const db = new Database("database.db");

// Cria tabela se não existir
db.exec(`
  CREATE TABLE IF NOT EXISTS produtos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    cor TEXT,
    formato TEXT,
    categoria TEXT,
    preco REAL NOT NULL
  );
`);

// 🔹 Seed automático (gera dados de exemplo se o banco estiver vazio)
const rowCount = db.prepare("SELECT COUNT(*) as count FROM produtos").get().count;
if (rowCount === 0) {
    const insert = db.prepare(`
    INSERT INTO produtos (nome, cor, formato, categoria, preco)
    VALUES (?, ?, ?, ?, ?)
  `);
    const exemplos = [
        ["Caneca Azul", "azul", "redonda", "cozinha", 25.9],
        ["Caneca Vermelha", "vermelha", "quadrada", "cozinha", 27.5],
        ["Camiseta Preta", "preta", "padrão", "vestuário", 39.9],
        ["Boné Azul", "azul", "curvo", "acessórios", 59.9],
        ["Mouse Óptico", "preto", "ergonômico", "tecnologia", 89.9],
        ["Fone Bluetooth", "branco", "compacto", "tecnologia", 199.9],
        ["Tênis Branco", "branco", "esportivo", "vestuário", 299.9],
    ];
    exemplos.forEach((p) => insert.run(...p));
    console.log("🧩 Banco populado com produtos de exemplo.");
}

export default db;
