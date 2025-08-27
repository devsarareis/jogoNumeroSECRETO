let listaDeNumerosSorteados = []; 
let numeroLimite = 10;
        
    // Gera um número secreto aleatório entre 1 e 10
let numeroSecreto = gerarNumeroAleatorio();
console.log(numeroSecreto); // Mostra no console (útil para testes)

// Contador de tentativas
let tentativas = 1;

// Função para exibir texto em um elemento HTML (por tag)
function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag); // Pega o elemento da tag (ex: 'h1' ou 'p')
    campo.innerHTML = texto; // Altera o conteúdo do elemento
    responsiveVoice.speak(texto, "Brazilian Portuguese Female", {rate:1.2}); // Usa a API para falar o texto em voz alta        
    
}
// Exibe os textos iniciais no título e no parágrafo
function exibirMensagemInicial() {
    exibirTextoNaTela('h1', 'Bem-vindo ao Jogo do Número Secreto!');
    exibirTextoNaTela('p', 'Escolha um número entre 1 e 10');
}


// Função que é chamada quando o jogador clica no botão para verificar o chute
function verificarChute() {
    let chute = document.querySelector('input').value; // Pega o valor digitado no input

    if (chute == numeroSecreto) {
        exibirTextoNaTela('h1', 'Acertou!');
        
        // Verifica se deve usar "tentativa" ou "tentativas"
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Você acertou o número secreto em ${tentativas} ${palavraTentativa}.`;
        exibirTextoNaTela('p', mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled'); // Habilita o botão de reiniciar

    } else {
        // Errou: mostra se o número secreto é maior ou menor
        if (chute > numeroSecreto) {
            exibirTextoNaTela('h1', 'Errou!');
            exibirTextoNaTela('p', `O número secreto é menor que ${chute}.`);
        } else {
            exibirTextoNaTela('h1', 'Errou!' )
            exibirTextoNaTela('p', `O número secreto é maior que ${chute}.`);
        }

        tentativas++; // Aumenta o número de tentativas
        limparcampo(); // Limpa o campo de input para o próximo chute
    }
}

// Função que gera um número aleatório entre 1 e 10 lL
function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;

    if (quantidadeDeElementosNaLista >= numeroLimite) {
        alert('Todos os números limite já foram sorteados. Reiniciando a lista.');
        listaDeNumerosSorteados = []; // Reseta a lista se todos os números já foram sorteados
    }
    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio(); // Gera outro número se já foi sorteado
    } else {
        listaDeNumerosSorteados.push(numeroEscolhido); // Adiciona o número à lista de sorteados
        return numeroEscolhido;
    }
}

function limparcampo() {
    let chute= document.querySelector('input');
    chute.value = '';     // Limpa o campo de input
}
    
function reiniciarJogo() {
    numeroSecreto=gerarNumeroAleatorio(); // Gera um novo número secreto
    limparcampo(); // Limpa o campo de input
    tentativas = 1; // Reseta o contador de tentativas

    exibirMensagemInicial(); // Exibe a mensagem inicial                                                                                                                                                                                                                            
   document.getElementById('reiniciar').setAttribute('disabled', 'true'); // Desabilita o botão de reiniciar        

}