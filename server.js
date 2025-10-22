import express from "express";
import produtosRouter from "./routes/produtos.js";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

app.use("/produtos", produtosRouter);

app.listen(3000, () => {
    console.log("🚀 Servidor rodando em http://localhost:3000");
});
