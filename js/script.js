// ==========================================
// 1. ALTERNAR TEMA (CLARO/ESCURO)
// ==========================================
function alternarTema() {
    const body = document.body;
    const atual = body.getAttribute("data-theme");
    if (atual === "light") {
        body.removeAttribute("data-theme");
    } else {
        body.setAttribute("data-theme", "light");
    }
}

// ==========================================
// 2. DICA DO DIA ALEATÓRIA
// ==========================================
function mostrarDica() {
    const dicas = [
        "Beba pelo menos 35ml de água por quilo do seu corpo hoje!",
        "O descanso é onde o músculo realmente cresce. Durma bem hoje à noite!",
        "Consistência vence a intensidade. Vá treinar, mesmo que esteja sem foco hoje.",
        "Não pule o aquecimento! Ele previne lesões graves e otimiza a carga útil.",
        "Consumir proteínas em todas as refeições ajuda a manter a saciedade e a hipertrofia.",
        "Come frango que deixa de ser frango"
    ];
    const textoDica = document.getElementById("texto-dica");
    const dicaAleatoria = dicas[Math.floor(Math.random() * dicas.length)];
    
    textoDica.innerText = dicaAleatoria;
    textoDica.classList.remove("d-none");
}

// ==========================================
// 3. CALCULADORA DE IMC
// ==========================================
function calcularIMC() {
    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);
    const resultadoDiv = document.getElementById("resultado-imc");
    const valorImc = document.getElementById("valor-imc");
    const classificacao = document.getElementById("classificacao-imc");

    if (!peso || !altura || altura <= 0) {
        alert("Por favor, insira valores válidos de peso e altura.");
        return;
    }

    const imc = (peso / (altura * altura)).toFixed(2);
    valorImc.innerText = imc;

    // Remove o destaque de todas as linhas antes de aplicar o novo
    document.getElementById("categoria-abaixo").className = "mb-2 d-flex justify-content-between border-bottom border-secondary p-2 rounded";
    document.getElementById("categoria-normal").className = "mb-2 d-flex justify-content-between border-bottom border-secondary p-2 rounded";
    document.getElementById("categoria-sobrepeso").className = "mb-2 d-flex justify-content-between border-bottom border-secondary p-2 rounded";
    document.getElementById("categoria-obesidade").className = "mb-2 d-flex justify-content-between p-2 rounded";

    let classe = "";
    if (imc < 18.5) {
        classe = "Abaixo do peso";
        document.getElementById("categoria-abaixo").classList.add("bg-destaque-abaixo");
    } else if (imc >= 18.5 && imc < 25) {
        
        classe = "Peso normal";
        document.getElementById("categoria-normal").classList.add("bg-destaque-normal");
    } else if (imc >= 25 && imc < 30) {
        classe = "Sobrepeso";
        document.getElementById("categoria-sobrepeso").classList.add("bg-destaque-sobrepeso");
    } else {
        classe = "Obesidade";
        document.getElementById("categoria-obesidade").classList.add("bg-destaque-obesidade");
    }

    classificacao.innerText = classe;
    resultadoDiv.classList.remove("d-none");
}

// ==========================================
// 4. ANIMAÇÃO DE ROLAGEM SUAVE (OBSERVER)
// ==========================================
document.addEventListener("DOMContentLoaded", function () {
    const secoes = document.querySelectorAll(".scroll-animation");
    
    const rastreador = new IntersectionObserver((entradas) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add("show");
            }
        });
    }, { threshold: 0.1 });
    
    secoes.forEach(secao => rastreador.observe(secao));
});

// ==========================================
// 5. PROCESSAMENTO DO QUIZ (TREINO IDEAL)
// ==========================================
function calcularQuiz() {
    const q1 = document.querySelector('input[name="quizQ1"]:checked');
    const q2 = document.querySelector('input[name="quizQ2"]:checked');
    const resultadoBox = document.getElementById("resultado-quiz");
    const textoResultado = document.getElementById("texto-resultado-quiz");

    // Validação se o usuário esqueceu de marcar algum campo
    if (!q1 || !q2) {
        alert("Por favor, selecione uma resposta para cada pergunta do quiz.");
        return;
    }

    const dias = q1.value;
    const foco = q2.value;
    let treinoRecomendado = "";

    // Lógica condicional estruturada
    if (dias === "5dias") {
        treinoRecomendado = "ABCD (Alta intensidade dividida por grupos e máximo descanso)";
    } else if (dias === "4dias") {
        treinoRecomendado = "Upper / Lower (Excelente equilíbrio estimulando o corpo 2x por semana)";
    } else { // Caso selecione '3dias'
        if (foco === "tempo") {
            treinoRecomendado = "Full Body (Foco em exercícios compostos e grande otimização de tempo)";
        } else {
            treinoRecomendado = "ABC (A tradicional divisão focada em estímulos sequenciais eficientes)";
        }
    }

    // Exibe o bloco de resultados e injeta o texto gerado
    textoResultado.innerText = treinoRecomendado;
    resultadoBox.classList.remove("d-none");
}

// ==========================================
// 6. DETECÇÃO E AÇÃO DO BOTÃO VOLTAR AO TOPO
// ==========================================
window.addEventListener("scroll", function () {
    const btnTop = document.getElementById("back-to-top");
    // Se rolar a página mais de 300 pixels para baixo, mostra o botão. Senão, oculta.
    if (window.scrollY > 300) {
        btnTop.classList.remove("d-none");
    } else {
        btnTop.classList.add("d-none");
    }
});

function voltarAoTopo() {
    window.scrollTo({
        top: 0,
        behavior: "smooth" // Garante o deslizamento suave até o topo
    });
}