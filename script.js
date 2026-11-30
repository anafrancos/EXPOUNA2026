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

// Sistema de reprodução de música
const audioMusica = new Audio();

audioMusica.preload = "auto";

// Abrir a seleção de musicas 
botaoJogar.addEventListener("click", function() {

    campoNome.value = "";
    erroNome.textContent = "";
    menu.classList.remove("ativa");
    telaJogador.classList.add("ativa");
    campoNome.focus();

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

 // Catálogo de músicas
const arquivosMusicas = {
    estrelinha: "/musicas/brilha_brilha.mp3",
    nirvana: "/musicas/smells_like_teen_spirit.mp3",
    depois: "/musicas/depois.mp3",
    vaivendo: "/musicas/vai_vendo.mp3",
    billie: "/musicas/billie_jean.mp3"
};


// Gerar automaticamente as notas da Billie Jean
function gerarNotasBillie() {

    const notas = [];

    // Intervalo entre as batidas: 117 BPM
    const intervalo = 60 / 117;

    // Sequência de colunas
    const colunas = [1, 3, 2, 4, 1, 2, 3, 4];

    // Sequência de alturas
    const alturas = [55, 55, 100, 55, 160, 55, 100, 55];

    let indice = 0;

    while (true) {

        // Calcular o momento da próxima nota
        const tempo = 1 + indice * intervalo;

        // Parar quando chegar ao final da música
        if (tempo >= 295) {
            break;
        }

        // Adicionar a nota ao mapa
        notas.push({
            tempo: Number(tempo.toFixed(3)),
            coluna: colunas[indice % colunas.length],
            altura: alturas[indice % alturas.length]
        });

        indice++;
    }

    return notas;
}

// Gerar automaticamente as notas de Brilha, Brilha, Estrelinha
function gerarNotasEstrelinha() {

    const notas = [];

    // Intervalo entre as batidas: 100 BPM
    const intervalo = 60 / 100;

    const colunas = [1, 2, 3, 4, 3, 2, 1, 2];

    const alturas = [55, 55, 100, 55, 55, 100, 55, 160];

    let indice = 0;

    while (true) {

        const tempo = 1 + indice * intervalo;

        if (tempo >= 149) {
            break;
        }

        notas.push({
            tempo: Number(tempo.toFixed(3)),
            coluna: colunas[indice % colunas.length],
            altura: alturas[indice % alturas.length]
        });

        indice++;
    }

    return notas;
}

// Gerar automaticamente as notas de Smells Like Teen Spirit
function gerarNotasNirvana() {

    const notas = [];

    // Intervalo entre as batidas: 117 BPM
    const intervalo = 60 / 117;

    const colunas = [1, 3, 2, 4, 2, 1, 4, 3];

    const alturas = [100, 55, 55, 160, 55, 100, 55, 55];

    let indice = 0;

    while (true) {

        const tempo = 1 + indice * intervalo;

        if (tempo >= 285) {
            break;
        }

        notas.push({
            tempo: Number(tempo.toFixed(3)),
            coluna: colunas[indice % colunas.length],
            altura: alturas[indice % alturas.length]
        });

        indice++;
    }

    return notas;
}

// Gerar automaticamente as notas de Depois
function gerarNotasDepois() {

    const notas = [];

    // Intervalo entre as batidas: 100 BPM
    const intervalo = 60 / 100;

    const colunas = [1, 2, 4, 3, 2, 4, 1, 3];

    const alturas = [55, 100, 55, 55, 160, 55, 100, 55];

    let indice = 0;

    while (true) {

        const tempo = 1 + indice * intervalo;

        if (tempo >= 183) {
            break;
        }

        notas.push({
            tempo: Number(tempo.toFixed(3)),
            coluna: colunas[indice % colunas.length],
            altura: alturas[indice % alturas.length]
        });

        indice++;
    }

    return notas;
}

// Gerar automaticamente as notas de Vai Vendo
function gerarNotasVaiVendo() {

    const notas = [];

    // Intervalo entre as batidas: 135 BPM
    const intervalo = 60 / 135;

    // Sequência de colunas
    const colunas = [2, 4, 1, 3, 4, 2, 3, 1];

    // Sequência de alturas
    const alturas = [55, 100, 55, 160, 55, 55, 100, 55];

    let indice = 0;

    while (true) {

        const tempo = 1 + indice * intervalo;

        // Parar quando chegar ao final da música
        if (tempo >= 188) {
            break;
        }

        notas.push({
            tempo: Number(tempo.toFixed(3)),
            coluna: colunas[indice % colunas.length],
            altura: alturas[indice % alturas.length]
        });

        indice++;
    }

    return notas;
}


// Mapas musicais
const mapasMusicais = {

    billie: {
        bpm: 117,
        notas: gerarNotasBillie()
    },

    estrelinha: {
        bpm: 100,
        notas: gerarNotasEstrelinha()
    },

    nirvana: {
        bpm: 117,
        notas: gerarNotasNirvana()
    },

    depois: {
        bpm: 100,
        notas: gerarNotasDepois()
    },

    vaivendo: {
        bpm: 135,
        notas: gerarNotasVaiVendo()
    }

};


// Controle das notas da música
let indiceNota = 0;
let mapaAtual = null;
let musicaSelecionada = null;


function verificarNotas() {

    // Verificar se existe um mapa selecionado
    if (!mapaAtual) {
        return;
    }

    // Verificar se ainda existem notas no mapa
    if (indiceNota >= mapaAtual.notas.length) {
        return;
    }

    // Buscar a próxima nota
    const nota = mapaAtual.notas[indiceNota];

    // Verificar se chegou o momento de criar a peça
    if (audioMusica.currentTime >= nota.tempo) {

        criarPeca(nota.coluna - 1, nota.altura);

        // Avançar para a próxima nota
        indiceNota++;
    }
}


// Selecionar uma música
listaMusicas.forEach(function(botao) {

    botao.addEventListener("click", function() {

        const titulo = botao.querySelector("h3").textContent;
        const artista = botao.querySelector("p").textContent;

        // Identificar a música selecionada
        const identificador = botao.dataset.tituloMusica;
        
        musicaSelecionada = identificador;

        // Encontrar o arquivo correspondente
        const arquivoSelecionado = arquivosMusicas[identificador];

        if (!arquivoSelecionado) {
            console.error("Música não cadastrada:", identificador);
            return;
        }

        // Carregar a música selecionada
        audioMusica.src = arquivoSelecionado;
        audioMusica.load();

        tituloJogo.textContent = titulo;
        artistaJogo.textContent = artista;

       elementoMusicaSelecionada.textContent = titulo;

        musicas.classList.remove("ativa");
        dificuldades.classList.add("ativa");

    });

});


// Sair do jogo
botaoSair.addEventListener("click", function() {
    pararJogo();

    audioMusica.pause();
    audioMusica.currentTime = 0;

    jogo.classList.remove("ativa");
    musicas.classList.add("ativa");
});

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
// Configurações de cada dificuldade
const configuracoes = {
    facil: {
        velocidadeInicial: 120,
        velocidadeFinal: 220,
        intervalo: 1000
    },

    medio: {
        velocidadeInicial: 180,
        velocidadeFinal: 320,
        intervalo: 750
    },

    dificil: {
        velocidadeInicial: 250,
        velocidadeFinal: 450,
        intervalo: 500
    },

    impossivel: {
        velocidadeInicial: 350,
        velocidadeFinal: 650,
        intervalo: 300
    }
};

// Variáveis de velocidade e duração
let velocidade = 120;
let tempoPartida = 0;
let duracaoPartida = 0;

// Multiplicador controlado futuramente pelo potenciômetro
let multiplicadorVelocidade = 1;

// Criar uma nova peça
// Math.floor(Math.random() * 4) - sorteia uma coluna
// Math.random() - gera numero aleatório entre 0 e 1
// Math.floor() - arredonda para baixo
// Resultados possíveis são: coluna 1, 2, 3 e 4 (índice 0, 1, 2, 3)
// Criar uma nova peça

function criarPeca(coluna, altura) {

    // Criar o elemento HTML
    const peca = document.createElement("div");

    // Adicionar a classe da peça e sua cor
    peca.classList.add("peca");
    peca.classList.add(cores[coluna]);

    // Verificar se é uma peça longa
    if (altura > 55) {
        peca.classList.add("peca-longa");
    }

    // Definir o tamanho da peça
    peca.style.height = altura + "px";

    // Definir a posição inicial
    peca.style.top = -altura + "px";

    // Inserir a peça na coluna escolhida
    colunas[coluna].appendChild(peca);

    // Armazenar as informações da peça
    pecas.push({
        elemento: peca,
        coluna: coluna,
        posicao: -altura,
        altura: altura,
        longa: altura > 55,
        segurando: false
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

    // Atualizar o tempo da partida
    tempoPartida += delta;

    // Verificar se chegou o momento de criar uma nota
    verificarNotas();

    // Calcular o progresso entre 0 e 1
    const progresso = Math.min(
        tempoPartida / duracaoPartida,
        1
    );

    // Buscar as configurações da dificuldade
    const config = configuracoes[nivelSelecionado];

    // Aumentar a velocidade progressivamente
    velocidade = config.velocidadeInicial +
        (config.velocidadeFinal - config.velocidadeInicial)
        * progresso;

    // Aplicar o ajuste do potenciômetro
    velocidade *= multiplicadorVelocidade;

    // Atualizar a barra de progresso
    document.getElementById("progresso").style.width =
        (progresso * 100) + "%";
        
    pecas.forEach(function(peca) {
        peca.posicao += velocidade * delta;
        peca.elemento.style.top = peca.posicao + "px";
    }); 

    pecas = pecas.filter(function(peca) {

    // Nota longa segurada até o final
    if (peca.segurando &&
        peca.posicao >= zonaAcerto.offsetTop) {

        pontos += 100 + peca.altura;
        combo++;
        acertos++;
        maiorCombo = Math.max(maiorCombo, combo);

        peca.elemento.remove();

        atualizarPlacar();

        mostrarFeedback("PERFEITO!", "#4ade80");

        return false;
    }

    // Nota que passou sem ser acertada
    if (peca.posicao >= peca.elemento.parentElement.clientHeight) {
        peca.elemento.remove();

        combo = 0;
        erros++;

        atualizarPlacar();

        mostrarFeedback("PERDEU!", "#f87171");

        return false;
    }

    return true;
    });

    // Verificar se a partida terminou
    if (tempoPartida >= duracaoPartida) {
    mostrarResultados();
    return;
}

    animacao = requestAnimationFrame(moverPecas);
}

// Iniciar partida
function iniciarJogo() {
    pararJogo();

    pontos = 0;
    combo = 0;
    tempoPartida = 0;
    duracaoPartida = audioMusica.duration;
    mapaAtual = mapasMusicais[ musicaSelecionada ];
    indiceNota = 0;
    acertos = 0;
    erros = 0;
    maiorCombo = 0;

    atualizarPlacar();
    clearTimeout(tempoFeedback);
    feedback.textContent = "";

    // Buscar as configurações da dificuldade escolhida
    const config = configuracoes[nivelSelecionado];

    // Definir a velocidade inicial
    velocidade = config.velocidadeInicial;

    // Reiniciar o multiplicador
    multiplicadorVelocidade = 1;

    // Reiniciar a barra de progresso
    document.getElementById("progresso").style.width = "0%";

    // Reiniciar a música
    audioMusica.currentTime = 0;

    // Iniciar a reprodução
    audioMusica.play().catch(function(erro) {
    console.error("Erro ao reproduzir música:", erro);
});

jogoAtivo = true;

    animacao = requestAnimationFrame(moverPecas);
}

// Parar partida
function pararJogo() {

    jogoAtivo = false;

    clearInterval(intervaloContagem);
    textoContagem.textContent = "";
    clearTimeout(tempoFeedback);

    clearInterval(intervaloPecas);

    cancelAnimationFrame(animacao);

    pecas.forEach(function(peca) {
        peca.elemento.remove();
    });

    pecas = [];

    ultimoTempo = null;

}

// Sistema de pontuação
let pontos = 0;
let combo = 0;
let acertos = 0;
let erros = 0;
let maiorCombo = 0;

const textoPontos = document.getElementById("pontos");
const textoCombo = document.getElementById("combo");
const feedback = document.getElementById("feedback");

const zonaAcerto = document.getElementById("zona-acerto");

// Atualizar o placar na tela
function atualizarPlacar() {

    textoPontos.textContent = pontos;

    textoCombo.textContent = combo + "x";

}

// Mostrar mensagens durante a partida
let tempoFeedback;

function mostrarFeedback(mensagem, cor) {

    clearTimeout(tempoFeedback);

    feedback.textContent = mensagem;

    feedback.style.color = cor;

    tempoFeedback = setTimeout(function() {

        feedback.textContent = "";

    }, 500);

}

// Verificar se o jogador acertou
function pressionarBotao(numero) {
    if (!jogoAtivo) {
        return;
    }

    const indice = numero - 1;
    const limite = zonaAcerto.offsetTop;

    const pecaAcertada = pecas.find(function(peca) {

        return peca.coluna === indice &&
               !peca.segurando &&
               peca.posicao + peca.altura >= limite &&
               peca.posicao < limite + zonaAcerto.clientHeight;

    });

    if (pecaAcertada) {
        if (pecaAcertada.longa) {

            // Começar a segurar a nota
            pecaAcertada.segurando = true;

            pecaAcertada.elemento.classList.add("segurando");

        } else {

            // Acertar uma nota curta
            pontos += 100;
            combo++;
            acertos++;
            maiorCombo = Math.max(maiorCombo, combo);

            pecaAcertada.elemento.remove();
            pecas = pecas.filter(function(peca) {
                return peca !== pecaAcertada;
            });

            mostrarFeedback("ACERTO!", "#4ade80");

        }
    } else {

        combo = 0;
        erros++;

        mostrarFeedback("ERROU!", "#f87171");

    }

    atualizarPlacar();
}

// Detectar as teclas do teclado
document.addEventListener("keydown", function(evento) {

    if (evento.repeat) {
        return;
    }

    if (["1", "2", "3", "4"].includes(evento.key)) {

        pressionarBotao(Number(evento.key));

    }

});

// Tela de dificuldade 
const dificuldades = document.getElementById("dificuldades");
const botaoVoltarDificuldade = document.getElementById("voltar-dificuldade");
const elementoMusicaSelecionada = document.getElementById("musica-selecionada");
const listaDificuldades = document.querySelectorAll(".nivel");
let nivelSelecionado = "facil";

// Selecionar dificuldade
listaDificuldades.forEach(function(botao) {

    botao.addEventListener("click", function() {
        nivelSelecionado = botao.dataset.nivel;
        const nomeNivel = botao.querySelector("h3").textContent;
        
        resumoRemix.textContent =
            tituloJogo.textContent + " · " + nomeNivel;
        estiloSelecionado = "original";

        listaRemixes.forEach(function(remix) {
            remix.classList.toggle(
                "selecionado",
                remix.dataset.estilo === "original"
            );
        });

        dificuldades.classList.remove("ativa");
        remixes.classList.add("ativa");
    });
});

// Voltar para a seleção de músicas
botaoVoltarDificuldade.addEventListener("click", function() {

    dificuldades.classList.remove("ativa");
    musicas.classList.add("ativa");

});

// Tela de seleção de remix
const remixes = document.getElementById("remixes");
const botaoVoltarRemix = document.getElementById("voltar-remix");
const resumoRemix = document.getElementById("resumo-remix");
const listaRemixes = document.querySelectorAll(".remix");
const botaoConfirmarRemix = document.getElementById("confirmar-remix");
let estiloSelecionado = "original";

// Selecionar estilo musical

listaRemixes.forEach(function(botao) {

    botao.addEventListener("click", function() {
        estiloSelecionado = botao.dataset.estilo;

        listaRemixes.forEach(function(remix) {
            remix.classList.remove("selecionado");
        });

        botao.classList.add("selecionado");
    });
});

// Voltar para a seleção de dificuldade
botaoVoltarRemix.addEventListener("click", function() {

    remixes.classList.remove("ativa");
    dificuldades.classList.add("ativa");

});

// Confirmar remix e iniciar partida
botaoConfirmarRemix.addEventListener("click", function() {

    remixes.classList.remove("ativa");
    jogo.classList.add("ativa");

    iniciarContagem();

});

// Detectar quando o jogador solta uma nota
function soltarBotao(numero) {
    if (!jogoAtivo) {
        return;
    }

    const indice = numero - 1;

    pecas = pecas.filter(function(peca) {

        if (peca.coluna === indice && peca.segurando) {

            combo = 0;
            erros++;
            mostrarFeedback("SOLTOU CEDO!", "#f87171");
            peca.elemento.remove();
            return false;
        }

        return true;

    });

    atualizarPlacar();
}

document.addEventListener("keyup", function(evento) {

    if (["1", "2", "3", "4"].includes(evento.key)) {

        soltarBotao(Number(evento.key));

    }
});

// Contagem regressiva
const textoContagem = document.getElementById("contagem");
let intervaloContagem;

// Preparar o jogador antes da partida
function iniciarContagem() {

    if (!Number.isFinite(audioMusica.duration)) {
    console.error("A duração da música ainda não foi carregada.");
    return;
}

    pararJogo();

    pontos = 0;
    combo = 0;

    atualizarPlacar();

    feedback.textContent = "";

    document.getElementById("progresso").style.width = "0%";

    let segundos = 3;

    textoContagem.textContent = segundos;
    textoContagem.style.color = "white";

    intervaloContagem = setInterval(function() {
        segundos--;

        if (segundos > 0) {

            textoContagem.textContent = segundos;

        } else if (segundos === 0) {

            textoContagem.textContent = "VAI!";
            textoContagem.style.color = "#4ade80";

        } else {

            clearInterval(intervaloContagem);

            textoContagem.textContent = "";

            iniciarJogo();

        }

    }, 1000);
}

// Tela de resultados
const resultados = document.getElementById("resultados");

function mostrarResultados() {
    pararJogo();
    audioMusica.pause();
    audioMusica.currentTime = 0;

    // Calcular a precisão
    const total = acertos + erros;

    const precisao = total > 0
        ? (acertos / total) * 100
        : 0;

    // Mostrar as estatísticas

    document.getElementById("resultado-pontos")
        .textContent = pontos.toLocaleString("pt-BR");

    document.getElementById("resultado-acertos")
        .textContent = acertos;

    document.getElementById("resultado-erros")
        .textContent = erros;

    document.getElementById("resultado-combo")
        .textContent = maiorCombo + "x";

    document.getElementById("resultado-precisao")
        .textContent = precisao.toFixed(1) + "%";

    // Identificar a dificuldade escolhida
    const nomeNivel = document.querySelector(
        `.nivel[data-nivel="${nivelSelecionado}"] h3`
    ).textContent;

    // Identificar o remix escolhido
    const nomeEstilo = document.querySelector(
        `.remix[data-estilo="${estiloSelecionado}"] h3`
    ).textContent;

    // Mostrar música, dificuldade e estilo
    document.getElementById("resumo-resultado")
        .textContent = tituloJogo.textContent +
        " · " + nomeNivel +
        " · " + nomeEstilo;

    // Abrir a tela de resultados
    jogo.classList.remove("ativa");
    resultados.classList.add("ativa");

    // Preparar os dados da partida
    partidaPendente = {
        nome_jogador: nomeJogador,
        pontuacao: pontos,
        musica: tituloJogo.textContent,
        dificuldade: nivelSelecionado,
        remix: estiloSelecionado,
        acertos: acertos,
        erros: erros,
        maior_combo: maiorCombo,
        precisao: precisao
    };

    // Salvar no banco de dados
    salvarResultado();
}

// Jogar novamente
document.getElementById("jogar-novamente")
    .addEventListener("click", function() {

        resultados.classList.remove("ativa");
        jogo.classList.add("ativa");

        iniciarContagem();

    });

// Escolher outra música
document.getElementById("outra-musica")
    .addEventListener("click", function() {
        resultados.classList.remove("ativa");
        musicas.classList.add("ativa");
    });

// Voltar ao menu principal
document.getElementById("voltar-menu")
    .addEventListener("click", function() {
        resultados.classList.remove("ativa");
        menu.classList.add("ativa");
    });

// Identificação do jogador
const telaJogador = document.getElementById("jogador");
const campoNome = document.getElementById("nome-jogador");
const erroNome = document.getElementById("erro-nome");
let nomeJogador = "";

// Confirmar a identificação do jogador
function confirmarJogador() {

    const nome = campoNome.value.trim();

    if (nome.length < 2) {

        erroNome.textContent =
            "Digite um nome ou apelido válido.";

        return;
    }

    nomeJogador = nome;
    erroNome.textContent = "";
    telaJogador.classList.remove("ativa");
    musicas.classList.add("ativa");

}

// Confirmar pelo botão
document.getElementById("confirmar-jogador")
    .addEventListener("click", confirmarJogador);

// Confirmar pressionando Enter
campoNome.addEventListener("keydown", function(evento) {

    if (evento.key === "Enter") {
        confirmarJogador();
    }

});

// Voltar ao menu
document.getElementById("voltar-jogador")
    .addEventListener("click", function() {

        telaJogador.classList.remove("ativa");
        menu.classList.add("ativa");

    });

// Comunicação com o banco de dados
const statusSalvamento =
    document.getElementById("status-salvamento");

const botaoTentarSalvar =
    document.getElementById("tentar-salvar");

let partidaPendente = null;
let salvandoPartida = false;

async function salvarResultado() {

    if (!partidaPendente || salvandoPartida) return;

    salvandoPartida = true;

    botaoTentarSalvar.hidden = true;
    statusSalvamento.textContent = "Salvando resultado...";
    statusSalvamento.style.color = "#bcb1d3";

    try {

        const resposta = await fetch("/partidas", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(partidaPendente)
        });

        if (!resposta.ok) {
            throw new Error("Erro ao salvar partida");
        }

        partidaPendente = null;
        statusSalvamento.textContent =
            "Resultado salvo no ranking!";

        statusSalvamento.style.color = "#4ade80";

    } catch (erro) {

        console.error(erro);
        statusSalvamento.textContent =
            "Não foi possível salvar o resultado.";

        statusSalvamento.style.color = "#f87171";
        botaoTentarSalvar.hidden = false;

    } finally {

        salvandoPartida = false;

    }
}

botaoTentarSalvar.addEventListener(
    "click", salvarResultado
);

// Sistema de ranking
const telaRanking = document.getElementById("tela-ranking");
const listaRanking = document.getElementById("lista-ranking");
const statusRanking = document.getElementById("status-ranking");

async function carregarRanking() {

    statusRanking.textContent = "Carregando ranking...";
    listaRanking.replaceChildren();

    // Limpar os dados anteriores do pódio
    for (let i = 1; i <= 3; i++) {

        document.getElementById("nome-" + i)
            .textContent = "---";

        document.getElementById("pontos-" + i)
            .textContent = "0 pts";

        document.getElementById("avatar-" + i)
            .textContent = "?";

    }
    try {

        const resposta = await fetch("/ranking");

        if (!resposta.ok) {

            throw new Error("Erro ao consultar ranking");

        }

        const ranking = await resposta.json();
        statusRanking.textContent = "";

        // Verificar se existem partidas
        if (ranking.length === 0) {

            statusRanking.textContent =
                "Nenhuma partida registrada.";

            return;
        }

        // Preencher o pódio
        for (let i = 0; i < 3; i++) {
            const jogador = ranking[i];

            if (!jogador) continue;

            const posicao = i + 1;

            document.getElementById("nome-" + posicao)
                .textContent = jogador.nome_jogador;

            document.getElementById("pontos-" + posicao)
                .textContent =
                jogador.pontuacao.toLocaleString("pt-BR") + " pts";

            document.getElementById("avatar-" + posicao)
                .textContent =
                jogador.nome_jogador.charAt(0).toUpperCase();
        }

        // Preencher a classificação geral
        ranking.slice(3).forEach(function(jogador, indice) {

            const linha = document.createElement("div");
            linha.classList.add("linha-ranking");
            const numero = document.createElement("span");
            numero.classList.add("numero-ranking");
            numero.textContent = (indice + 4) + "º";
            const nome = document.createElement("span");
            nome.classList.add("nome-ranking");
            nome.textContent = jogador.nome_jogador;
            const pontos = document.createElement("span");
            pontos.classList.add("pontos-ranking");
            pontos.textContent =
                jogador.pontuacao.toLocaleString("pt-BR") + " pts";

            linha.append(numero, nome, pontos);
            listaRanking.appendChild(linha);

        });
    } catch (erro) {

        console.error(erro);
        statusRanking.textContent =
            "Não foi possível carregar o ranking.";
    }
}

// Abrir a tela de ranking
let origemRanking = menu;

function abrirRanking(telaOrigem) {
    origemRanking = telaOrigem;
    telaOrigem.classList.remove("ativa");
    telaRanking.classList.add("ativa");
    carregarRanking();
}

// Abrir pelo menu principal
document.getElementById("ranking")
    .addEventListener("click", function() {
        abrirRanking(menu);
    });

// Abrir pela tela de resultados
document.getElementById("ver-ranking")
    .addEventListener("click", function() {

        if (salvandoPartida || partidaPendente) {
            alert("Aguarde ou tente salvar o resultado primeiro.");
            return;
        }

        abrirRanking(resultados);
    });

// Voltar para a tela anterior
document.getElementById("voltar-ranking")
    .addEventListener("click", function() {
        telaRanking.classList.remove("ativa");
        origemRanking.classList.add("ativa");
    });

// Iniciar uma nova partida
document.getElementById("jogar-ranking")
    .addEventListener("click", function() {

        telaRanking.classList.remove("ativa");
        campoNome.value = "";
        erroNome.textContent = "";
        telaJogador.classList.add("ativa");
        campoNome.focus();
    });

    // Tela de instruções
    const telaInstrucoes =
    document.getElementById("tela-instrucoes");

// Abrir a tela de instruções
document.getElementById("instrucoes")
    .addEventListener("click", function() {

        menu.classList.remove("ativa");
        telaInstrucoes.classList.add("ativa");
    });

// Voltar ao menu principal
document.getElementById("voltar-instrucoes")
    .addEventListener("click", function() {

        telaInstrucoes.classList.remove("ativa");
        menu.classList.add("ativa");
    });

// Iniciar a identificação do jogador
document.getElementById("estou-pronto")
    .addEventListener("click", function() {

        telaInstrucoes.classList.remove("ativa");
        botaoJogar.click();
    });

// NAVEGAÇÃO PELO JOYSTICK

let indiceSelecionado = 0;
let ultimaTelaAtiva = null;

// Identificar a tela que está aberta
function obterTelaAtiva() {
    return document.querySelector(".tela.ativa");
}

// Identificar os botões disponíveis na tela
function obterBotoesNavegacao() {

    const telaAtiva = obterTelaAtiva();

    if (!telaAtiva || telaAtiva === jogo) {
        return [];
    }

    return Array.from(
        telaAtiva.querySelectorAll("button")
    ).filter(function(botao) {
        return !botao.disabled &&
               !botao.hidden &&
               botao.getClientRects().length > 0;
    });
}

// Atualizar o destaque da opção selecionada
function atualizarFocoJoystick() {

    const telaAtiva = obterTelaAtiva();

    // Reiniciar a seleção ao mudar de tela
    if (telaAtiva !== ultimaTelaAtiva) {
        indiceSelecionado = 0;
        ultimaTelaAtiva = telaAtiva;
    }

    const botoes = obterBotoesNavegacao();

    // Garantir que o índice seja válido
    if (indiceSelecionado >= botoes.length) {
        indiceSelecionado = 0;
    }

    const selecionado = botoes[indiceSelecionado];

    // Remover o destaque dos outros botões
    document.querySelectorAll(".foco-joystick")
        .forEach(function(botao) {
            if (botao !== selecionado) {
                botao.classList.remove("foco-joystick");
            }
        });

    // Destacar o botão selecionado
    if (selecionado) {
        selecionado.classList.add("foco-joystick");
    }
}

// Movimentar a seleção
function moverSelecao(direcao) {

    atualizarFocoJoystick();

    const botoes = obterBotoesNavegacao();

    if (botoes.length === 0) {
        return;
    }

    indiceSelecionado += direcao;

    // Voltar ao último botão
    if (indiceSelecionado < 0) {
        indiceSelecionado = botoes.length - 1;
    }

    // Voltar ao primeiro botão
    if (indiceSelecionado >= botoes.length) {
        indiceSelecionado = 0;
    }

    atualizarFocoJoystick();

    // Manter o botão selecionado visível
    botoes[indiceSelecionado].scrollIntoView({
        block: "nearest",
        inline: "nearest"
    });
}

// Confirmar a opção selecionada
function confirmarSelecao() {

    atualizarFocoJoystick();

    const botoes = obterBotoesNavegacao();

    if (botoes.length === 0) {
        return;
    }

    // Simular um clique no botão selecionado
    botoes[indiceSelecionado].click();

    atualizarFocoJoystick();
}

// CONTROLE DE VELOCIDADE PELO POTENCIÔMETRO

function atualizarVelocidadePotenciometro(valor) {

    // Validar o valor recebido
    if (!Number.isFinite(valor) ||
        valor < 0 || valor > 1023) {
        return;
    }

    // Converter o valor para uma velocidade entre 0.5x e 1.5x
    multiplicadorVelocidade = 0.5 + (valor / 1023);

}

// COMUNICAÇÃO COM O ARDUINO
6
let arduinoConectado = false;

const indicadorArduino = document.querySelector(
    "#status-arduino .indicador"
);

const statusArduino = document.getElementById(
    "status-texto"
);

// Atualizar o indicador de conexão
function atualizarStatusArduino(conectado) {

    arduinoConectado = conectado;

    indicadorArduino.classList.toggle(
        "conectado",
        conectado
    );

    if (conectado) {
        statusArduino.textContent = "Arduino conectado";
    } else {
        statusArduino.textContent = "Arduino desconectado";
    }
}

// Interpretar os comandos recebidos
function processarComandoArduino(comando) {

    // Navegação pelo joystick
    if (obterTelaAtiva() !== jogo) {

        if (comando === "CIMA" ||
            comando === "ESQUERDA") {

            moverSelecao(-1);
            return;
        }

        if (comando === "BAIXO" ||
            comando === "DIREITA") {

            moverSelecao(1);
            return;
        }

        if (comando === "OK") {

            confirmarSelecao();
            return;
        }
    }

    // Detectar os botões físicos pressionados
    if (/^P[1-4]$/.test(comando)) {

        const numero = Number(comando[1]);

        if (jogoAtivo) {

            pressionarBotao(numero);

            document.getElementById(
                "controle" + numero
            ).classList.add("pressionado");
        }

    // Detectar os botões físicos soltos
    } else if (/^S[1-4]$/.test(comando)) {

        const numero = Number(comando[1]);

        soltarBotao(numero);

        document.getElementById(
            "controle" + numero
        ).classList.remove("pressionado");
    }
}

// Buscar informações do Arduino
async function consultarArduino() {

    try {

        const resposta = await fetch("/arduino", {
            cache: "no-store"
        });

        if (!resposta.ok) {
            throw new Error("Falha na comunicação");
        }

        const dados = await resposta.json();

        atualizarStatusArduino(dados.conectado);

        atualizarFocoJoystick();

        if (dados.conectado) {

            dados.comandos.forEach(function(comando) {

                try {
                    processarComandoArduino(comando);
                } catch (erro) {
                    console.error(
                        "Erro ao processar comando:",
                        comando,
                        erro
                    );
                }

            });
        }

    } catch (erro) {

        console.error("Erro Arduino:", erro);

        atualizarStatusArduino(false);

    } finally {

        if (!arduinoConectado) {

            document.querySelectorAll(".controle")
                .forEach(function(controle) {
                    controle.classList.remove("pressionado");
                });
        }

        setTimeout(consultarArduino, 30);
    }
}

// Iniciar a comunicação
consultarArduino();