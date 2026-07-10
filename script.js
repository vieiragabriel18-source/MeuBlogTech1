const botao = document.getElementById("post_botao");
const botaoTexto = document.getElementById("post_botao-texto");
botao.addEventListener("click", () => {
    let texto = parseInt(botaoTexto.textContent) || 0;
    const jaDeuLike = botao.classList.toggle("ativo");

    if (jaDeuLike) {
        botaoTexto.textContent = texto + 1;
    } else{
         botaoTexto.textContent = texto - 1;

    }

});