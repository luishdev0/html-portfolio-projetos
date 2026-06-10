const botaoTema = document.getElementById("botaoTema");

botaoTema.addEventListener("click", () => {
    document.body.classList.toggle("claro");

    if (document.body.classList.contains("claro")) {
        botaoTema.textContent = "Tema escuro";
    } else {
        botaoTema.textContent = "Tema claro";
    }
});
