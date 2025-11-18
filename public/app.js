document
  .getElementById("formCadastro")
  .addEventListener("submit", async (e) => {
    e.preventDefault();

    const dados = {
      nome_completo: document.getElementById("nome_completo").value,
      usuario_acesso: document.getElementById("usuario_acesso").value,
      email_aluno: document.getElementById("email_aluno").value,
      senha: document.getElementById("senha").value,
      observacao: document.getElementById("observacao").value,
    };

    const resposta = await fetch("/api/alunos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados),
    });

    const json = await resposta.json();

    document.getElementById("mensagem").innerText = json.mensagem || json.erro;

    if (resposta.ok) {
      document.getElementById("formCadastro").reset();
    }
  });
