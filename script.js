const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Saindo da escola, você vê um protesto barulhento na praça. Cartazes mostram dados sobre diferenças salariais entre homens e mulheres na sua cidade. O que você faz?",
        alternativas: [
            {
                texto: "Pergunta aos manifestantes como pode ajudar e pega um folheto explicativo",
                afirmacao: "Você descobre que no seu bairro mulheres ganham 30% menos que homens no mesmo emprego. Isso mexeu com você. "
            },
            {
                texto: "Segue seu caminho, achando que não é problema seu.",
                afirmacao: "Mas no ônibus, um panfleto jogado no banco mostra que sua prima ganha menos que você numa função parecida..."
            }
        ]
    },
    {
        enunciado: "Na aula de sociologia no dia seguinte, a professora propõe um debate sobre o assunto usando os protestos como exemplo. Como você reage?",
        alternativas: [
            {
                texto: "Conta sobre o que viu e pergunta porque a desigualdade persiste mesmo com tantas leis",
                afirmacao: "Sua pergunta gera uma discussão acalorada sobre racismo estrutural no mercado de trabalho."
            },
            {
                texto: "Fica calado, mas anota tudo com atenção",
                afirmacao: "Ouviu histórias de colegas que sofreram discriminação e percebeu que o problema era maior do que imaginava."
            }
        ]
    },
    {
        enunciado: "No fim da aula, a professora divide a turma em grupos para criar projetos de conscientização. Seu grupo discute como abordar o tema:",
        alternativas: [
            {
                texto: "Sugere uma campanha nas redes sociais com histórias reais.",
                afirmacao: "Vocês coletaram depoimentos anônimos e descobrem casos chocantes até na própria escola."
            },
            {
                texto: "Propõe pesquisar empresas da região que praticam salários justos.",
                afirmacao: "Encontram apenas 2 empresas na cidade com políticas transparentes de igualdade salarial."
            }
        ]
    },
    {
        enunciado: "Na semana seguinte, ao apresentarem o projeto, um colega questiona: 'Mas e os homens que sofrem preconceito em empregos 'femininos'?'. Como você responde?",
        alternativas: [
            {
                texto: "Reconhece que é um problema, mas mostra dados: mulheres ainda são 80% das vítimas de diferença salarial",
                afirmacao: "O debate evolui para como todos os tipos de discriminação se conectam."
            },
            {
                texto: "Concorda e amplia: 'Isso prova que estereótipos prejudicam todo mundo!",
                afirmacao: "Sua turma decide incluir esse ângulo no projeto, mostrando como a desigualdade é um sistema complexo."
            }
        ]
    },
    {
        enunciado: "Um mês depois, vocês são convidados a apresentar o projeto na Câmara Municipal. Na plateia está a dona do maior comércio local - conhecida por pagar mal suas funcionárias. O que você faz?",
        alternativas: [
            {
                texto: "Apresenta os dados sem citar nomes, mas olhando fixamente pra ela",
                afirmacao: "No mês seguinte, duas funcionárias da loja recebem aumentos significativos."
            },
            {
                texto: "Convide-a para dar sua opinião durante a apresentação",
                afirmacao: "Ela se defende dizendo que 'o mercado dita os salários', mas sai claramente constrangida com os olhares de reprovação. "
            }
        ]
    },
];


let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "Em 2049...";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();
