// NÚMERO SECRETO
let numeroSecreto = Math.floor(Math.random() * 100) + 1;
console.log(numeroSecreto); 

// CONTADOR DE TENTATIVAS
let tentativas = 0;

// CAPTURANDO OS ELEMENTOS HTML
const campoPalpite = document.getElementById("palpite");
const botaoVerificar = document.getElementById("btnVerificar");
const botaoReiniciar = document.getElementById("btnReiniciar");
const mensagem = document.getElementById("mensagem");
const contador = document.getElementById("tentativas");

// FUNÇÃO PARA VERIFICAR O PALPITE
function verificarPalpite(){
    const palpite = Number(campoPalpite.value);

    // VALIDAR O NÚMERO
    if(campoPalpite.value === "" || !Number.isInteger(palpite) || palpite < 1 || palpite > 100){
        mensagem.textContent = "Digite um número inteiro entre 1 e 100:";
        return;
    }

    // CONTABILIZAR TENTATIVAS
    tentativas++;
    contador.textContent = tentativas;

    // VERIFICAR RESULTADO
    if(palpite === numeroSecreto){
        mensagem.textContent = "🎉 Parabéns! Você acertou o número secreto!";
        mensagem.style.color = "#36d399";
        finalizarJogo();
    }else if(palpite < numeroSecreto){
        mensagem.textContent = "📈 O número secreto é MAIOR! Tente novamente.";
        mensagem.style.color = "#3985ff";
    }else{
        mensagem.textContent = "📉 O número secreto é MENOR! Tente novamente.";
        mensagem.style.color = "#ff9f43";
    }
    campoPalpite.value = "";
    campoPalpite.focus();
}

// FUNÇÃO PARA FINALIZAR O JOGO
function finalizarJogo(){
    botaoVerificar.disabled = true;
    campoPalpite.disabled = true;
    botaoReiniciar.hidden = false;
}

// FUNÇÃO PARA REINICIAR O JOGO
function reiniciarJogo(){
    numeroSecreto = Math.floor(Math.random() * 100) + 1;
    tentativas = 0;
    contador.textContent = 0;
    mensagem.textContent = "Boa sorte! Faça seu primeiro palpite.";
    mensagem.style.color = "#aab8d0";
    campoPalpite.value = "";
    campoPalpite.disabled = false;
    botaoVerificar.disabled = false;
    botaoReiniciar.hidden = true;
    campoPalpite.focus();
}

// EVENTOS DE BOTÕES
botaoVerificar.addEventListener("click", verificarPalpite);
botaoReiniciar.addEventListener("click", reiniciarJogo);

// PERMITIR JOGAR PRESSIONANDO ENTER
campoPalpite.addEventListener("keypress", function(event){
    if(event.key === "Enter"){
        varificarPalpite();
    }
});
