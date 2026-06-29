const formulario = document.getElementById("formContato");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    // Verificação de campos obrigatórios
    if (!nome || !email || !mensagem) {
        alert("⚠️ Preencha todos os campos.");
        return;
    }

    // Validação de e-mail
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailValido.test(email)) {
        alert("⚠️ Digite um e-mail válido.");
        return;
    }

    // Sucesso
    alert("✅ Mensagem enviada com sucesso!");
    formulario.reset();
});
