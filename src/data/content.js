export const learningOptions = {
  video: {
    id: "video",
    title: "Video",
    intro: "Vamos aprender com uma explicacao visual e guiada.",
    explanation:
      "A agua muda de estado quando recebe frio ou calor. Com bastante frio, ela vira gelo.",
    adaptiveExplanation:
      "Pense na agua no congelador: depois de um tempo, ela fica dura. Isso significa que virou gelo."
  },
  images: {
    id: "images",
    title: "Imagens",
    intro: "Vamos usar figuras e comparacoes para entender.",
    explanation:
      "Veja a sequencia mental: copo com agua liquida -> congelador -> cubos de gelo.",
    adaptiveExplanation:
      "Imagine tres quadros: primeiro agua normal, depois muito frio, no final agua solida em forma de cubo."
  },
  steps: {
    id: "steps",
    title: "Passo a passo",
    intro: "Vamos dividir em partes pequenas e objetivas.",
    explanation:
      "1) Coloque agua em uma forma. 2) Leve ao congelador. 3) Espere. 4) A agua vira gelo.",
    adaptiveExplanation:
      "Vamos reduzir ainda mais: agua + muito frio + tempo = gelo."
  }
};

export const activityQuestion = {
  title: "Quando a agua fica muito fria no congelador, ela vira:",
  options: [
    { id: "a", text: "Vapor" },
    { id: "b", text: "Gelo", correct: true },
    { id: "c", text: "Fogo" },
    { id: "d", text: "Areia" }
  ]
};
