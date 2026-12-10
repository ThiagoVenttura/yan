// Quiz
const perguntas = [
    {
        texto: "Qual destes links é falso?",
        opcoes: ["youtube.com", "y0utube.com", "www.youtube.com/watch"],
        correta: 1,
        explicacao: "O número 0 foi usado no lugar da letra o. Esse é um truque clássico."
    },
    {
        texto: "Qual destes links é falso?",
        opcoes: ["google.com", "mail.google.com", "google.com.premio-gratis.net"],
        correta: 2,
        explicacao: "O domínio real é a parte antes da última barra: aqui, premio-gratis.net. O 'google.com' no início é só enfeite."
    },
    {
        texto: "Você recebe uma mensagem de um número desconhecido: \"Seu pacote foi retido, pague a taxa agora\". O que fazer?",
        opcoes: ["Clicar e pagar rápido", "Ignorar e consultar o site oficial da transportadora", "Encaminhar a amigos para avisar"],
        correta: 1,
        explicacao: "Mensagens com urgência e cobrança são sinal de golpe. Confirme direto no site ou app oficial."
    }
];

const quiz = document.getElementById("quiz");
let atual = 0;
let acertos = 0;

function mostrarPergunta() {
    const p = perguntas[atual];
    quiz.innerHTML = "";

    const progresso = document.createElement("p");
    progresso.className = "quiz-progresso";
    progresso.textContent = "Pergunta " + (atual + 1) + " de " + perguntas.length;

    const texto = document.createElement("p");
    texto.className = "quiz-pergunta";
    texto.textContent = p.texto;

    const opcoes = document.createElement("div");
    opcoes.className = "quiz-opcoes";

    const feedback = document.createElement("p");
    feedback.className = "quiz-feedback";

    p.opcoes.forEach(function (rotulo, i) {
        const botao = document.createElement("button");
        botao.type = "button";
        botao.className = "opcao";
        botao.textContent = rotulo;
        botao.addEventListener("click", function () {
            responder(i, opcoes, feedback);
        });
        opcoes.appendChild(botao);
    });

    quiz.append(progresso, texto, opcoes, feedback);
}

function responder(escolhida, opcoes, feedback) {
    const p = perguntas[atual];
    const botoes = opcoes.querySelectorAll("button");

    botoes.forEach(function (b, i) {
        b.disabled = true;
        if (i === p.correta) b.classList.add("certa");
    });

    if (escolhida === p.correta) {
        acertos++;
        feedback.textContent = "Correto! " + p.explicacao;
    } else {
        botoes[escolhida].classList.add("errada");
        feedback.textContent = "Não foi dessa vez. " + p.explicacao;
    }

    const proximo = document.createElement("button");
    proximo.type = "button";
    proximo.className = "proximo";
    proximo.textContent = atual < perguntas.length - 1 ? "Próxima pergunta" : "Ver resultado";
    proximo.addEventListener("click", function () {
        atual++;
        if (atual < perguntas.length) {
            mostrarPergunta();
        } else {
            mostrarResultado();
        }
    });
    quiz.appendChild(proximo);
    proximo.focus();
}

function mostrarResultado() {
    quiz.innerHTML = "";

    const titulo = document.createElement("p");
    titulo.className = "quiz-pergunta";
    titulo.textContent = "Você acertou " + acertos + " de " + perguntas.length + ".";

    const msg = document.createElement("p");
    msg.textContent = acertos === perguntas.length
        ? "Ótimo! Continue atento e compartilhe essas dicas com quem você conhece."
        : "Releia as dicas acima e tente de novo. Atenção é a melhor defesa.";

    const refazer = document.createElement("button");
    refazer.type = "button";
    refazer.className = "proximo";
    refazer.textContent = "Refazer o teste";
    refazer.addEventListener("click", function () {
        atual = 0;
        acertos = 0;
        mostrarPergunta();
    });

    quiz.append(titulo, msg, refazer);
}

mostrarPergunta();