const form = document.getElementById("form-contato");

if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const mensagem = document.getElementById("mensagem").value;

    emailjs.send(
      "service_5wiuzl9",
      "template_sqci22d",
      {
        name: nome,
        email: email,
        message: mensagem
      }
    )
    .then(() => {
      alert("Mensagem enviada, caralho 🔥");
      form.reset();
    })
    .catch(() => {
      alert("Deu merda no envio 😡");
    });
  });
}