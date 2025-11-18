const express = require("express");
const bcrypt = require("bcrypt");
const bodyParser = require("body-parser");
const cors = require("cors");
const db = require("./config/db");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

const saltRounds = 10;

// Endpoint de cadastro
app.post("/api/alunos", async (req, res) => {
  const { nome_completo, usuario_acesso, senha, email_aluno, observacao } =
    req.body;

  if (!nome_completo || !usuario_acesso || !senha || !email_aluno) {
    return res
      .status(400)
      .json({ erro: "Preencha todos os campos obrigatórios." });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email_aluno)) {
    return res.status(400).json({ erro: "E-mail inválido." });
  }

  try {
    const senha_hash = await bcrypt.hash(senha, saltRounds);

    const sql = `
            INSERT INTO alunos
            (nome_completo, usuario_acesso, senha_hash, email_aluno, observacao)
            VALUES (?, ?, ?, ?, ?)
        `;

    db.query(
      sql,
      [nome_completo, usuario_acesso, senha_hash, email_aluno, observacao],
      (err) => {
        if (err) {
          if (err.code === "ER_DUP_ENTRY") {
            return res
              .status(400)
              .json({ erro: "Usuário ou e-mail já cadastrado." });
          }
          return res.status(500).json({ erro: "Erro ao inserir no banco." });
        }

        return res
          .status(201)
          .json({ mensagem: "Aluno cadastrado com sucesso!" });
      }
    );
  } catch (error) {
    return res.status(500).json({ erro: "Erro interno do servidor." });
  }
});

// Iniciar servidor
app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});
