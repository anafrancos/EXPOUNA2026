// Fazer os botões funcionarem

// Identificar as telas
const menu = document.getElementById("menu");
const musicas = document.getElementById("musicas");
const jogo = document.getElementById("jogo");

// Identificando os botões
const botaoJogar = document.getElementById("jogar");
const botaoVoltar = document.getElementById("voltar");
const botaoSair = document.getElementById("sair-jogo");

// .querySelectorAll() - permite selecionar vários elementos de uma vez
const listaMusicas = document.querySelectorAll(".musica")

const tituloJogo = document.getElementById("titulo-jogo")
const artistaJogo = document.getElementById("artista-jogo")

// Abrir a seleção de musicas 
botaoJogar.addEventListener("click", function() {
    menu.classList.remove("ativa");
    musicas.classList.add("ativa");
});

// Voltar para menu principal
botaoVoltar.addEventListener("click", function() {
    musicas.classList.remove("ativa");
    menu.classList.add("ativa");
});

// Selecionar uma música
// .forEach() - percorre todos os botões de música
// .querySelector() - procura dentro do botao selecionado
// .textContent - permite ler ou modificar o texto do elemento
listaMusicas.forEach(function(botao) {
    botao.addEventListener("click", function() {
        const titulo = botao.querySelector("h3").textContent;
        const artista = botao.querySelector("p").textContent;

        tituloJogo.textContent = titulo;
        artistaJogo.textContent = artista;

        musicas.classList.remove("ativa");
        jogo.classList.add("ativa");
    });
});

// Sair do jogo
botaoSair.addEventListener("click", function() {
    jogo.classList.remove("ativa");
    musicas.classList.add("ativa");
})

// Configurações do jogo
// Guarda as quatro colunas do html
// Usa let nas variáveis que podem mudar de valor no decorrer do código e const para as que não mudam
const colunas = document.querySelectorAll(".coluna");

const cores = [
    "amarelo",
    "verde",
    "azul",
    "vermelho"
];

// Lista e armazenas as peças que existem na tela
let pecas = [];
// Avisa se existe alguma partida acontecendo
let jogoAtivo = false;
// Vai permitir controlar a criação de novas peças
let intervaloPecas;
// Vai permitir controlar e interromper a animação
let animacao;
// Vai ajudar a calcular o movimento
let ultimoTempo = null;

// Define quantos pixels as peças percorrem por segundo
const velocidade = 200;

// Criar uma nova peça
// Math.floor(Math.random() * 4) - sorteia uma coluna
// Math.random() - gera numero aleatório entre 0 e 1
// Math.floor() - arredonda para baixo
// Resultados possíveis são: coluna 1, 2, 3 e 4 (índice 0, 1, 2, 3)
function criarPeca() {
    const numeroColuna = Math.floor(Math.random() * 4);

    // Cria o elemento html
    const peca = document.createElement("div");

    // Adiciona as classes ()
    peca.classList.add("peca");
    peca.classList.add(cores[numeroColuna]);

    // Inseri as pecas dentros da coluna sorteada
    colunas[numeroColuna].appendChild(peca);

    // Usando push guarda as informações da peca
    pecas.push({
        elemento: peca,
        coluna: numeroColuna,
        posicao: -55
    });
}

// Movimentar as peças
function moverPecas(tempo) {

    if (!jogoAtivo) {
        return;
    }
    if (ultimoTempo === null) {
        ultimoTempo = tempo;
    }

    const delta = (tempo - ultimoTempo)/1000;

    ultimoTempo = tempo;
}