const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let negocios = [
  {
    id: 1,
    nome: "Padaria Central",
    categoria: "Alimentação",
    descricao: "Promoção de pães e bolos."
  }
];

// GET
app.get("/api/negocios", (req, res) => {
  res.json(negocios);
});

// POST
app.post("/api/negocios", (req, res) => {

  const novoNegocio = {
    id: Date.now(),
    nome: req.body.nome,
    categoria: req.body.categoria,
    descricao: req.body.descricao
  };

  negocios.push(novoNegocio);

  res.status(201).json({
    mensagem: "Negócio cadastrado com sucesso!",
    negocio: novoNegocio
  });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});