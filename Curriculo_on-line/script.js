// Mensagem de inicialização do portfólio
console.log("Portfólio carregado com sucesso!");
// Identifica os links do menu
const links = document.querySelectorAll(".nav-links a");
// Adiciona um efeito ao clicar nos links
links.forEach(function(link) {
    link.addEventListener("click", function() {
        console.log("Navegando para: " + link.textContent);
    });
});
