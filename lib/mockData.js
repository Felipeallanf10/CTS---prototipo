export const styles = [
  {
    id: "visual",
    title: "Visual",
    description: "Aprenda com imagens e comparacoes simples.",
    badge: "Imagens"
  },
  {
    id: "steps",
    title: "Passo a passo",
    description: "Conteudo dividido em pequenas etapas.",
    badge: "Guia"
  },
  {
    id: "interactive",
    title: "Interativo",
    description: "Exploracao com acoes e jogo educativo.",
    badge: "Jogo"
  },
  {
    id: "video",
    title: "Video",
    description: "Explicacao guiada com ritmo suave.",
    badge: "Midia"
  }
];

export const adaptationMap = {
  visual: "steps",
  steps: "interactive",
  interactive: "video",
  video: "visual"
};

export const moduleByStyle = {
  visual: [
    "Veja uma pizza inteira e duas metades iguais. Cada metade vale 1/2.",
    "Se dividirmos em 4 partes iguais, cada parte vale 1/4.",
    "Frações mostram quantas partes pegamos de um todo."
  ],
  steps: [
    "1) Primeiro, imagine um inteiro: uma pizza completa.",
    "2) Divida em partes iguais para manter justica.",
    "3) Conte as partes escolhidas: isso forma a fracão."
  ],
  interactive: [
    "Vamos brincar: clique na opcao que representa metade da pizza.",
    "Agora tente encontrar um quarto em figuras diferentes.",
    "Aprender por tentativa e feedback ajuda a fixar."
  ],
  video: [
    "Imagine um video curto mostrando a pizza sendo dividida.",
    "Pausa no momento em que aparece 1/2 e depois 1/4.",
    "Repetir a cena ajuda a consolidar o conceito."
  ]
};

export const questions = [
  {
    id: "q1",
    type: "multiple",
    prompt: "Qual opcao representa metade de uma pizza?",
    options: [
      { id: "a", label: "1/4", correct: false },
      { id: "b", label: "1/2", correct: true },
      { id: "c", label: "1/8", correct: false }
    ]
  },
  {
    id: "q2",
    type: "drag",
    prompt: "Arraste a fração correta para completar: metade =",
    draggableItems: [
      { id: "d1", label: "1/2", correct: true },
      { id: "d2", label: "1/3", correct: false },
      { id: "d3", label: "1/6", correct: false }
    ],
    targetLabel: "Solte aqui"
  },
  {
    id: "q3",
    type: "image",
    prompt: "Qual imagem representa 1/4?",
    options: [
      { id: "i1", label: "Quatro partes com uma pintada", visual: "🟦⬜⬜⬜", correct: true },
      { id: "i2", label: "Duas partes com uma pintada", visual: "🟦⬜", correct: false },
      { id: "i3", label: "Quatro partes com duas pintadas", visual: "🟦🟦⬜⬜", correct: false }
    ]
  }
];
