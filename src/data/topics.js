export const topics = [
  {
    id: "agua-estados",
    title: "Estados da agua",
    subtitle: "Entenda como frio e calor mudam a agua.",
    modes: {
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
        adaptiveExplanation: "Vamos reduzir ainda mais: agua + muito frio + tempo = gelo."
      }
    },
    activity: {
      title: "Quando a agua fica muito fria no congelador, ela vira:",
      options: [
        { id: "a", text: "Vapor" },
        { id: "b", text: "Gelo", correct: true },
        { id: "c", text: "Fogo" },
        { id: "d", text: "Areia" }
      ]
    }
  },
  {
    id: "ciclo-dia-noite",
    title: "Dia e noite",
    subtitle: "Descubra por que existe dia e noite.",
    modes: {
      video: {
        id: "video",
        title: "Video",
        intro: "Vamos observar o movimento da Terra com calma.",
        explanation:
          "A Terra gira sem parar. A parte voltada para o Sol fica clara (dia) e a outra fica escura (noite).",
        adaptiveExplanation:
          "Imagine uma bola girando perto de uma lanterna: um lado fica iluminado e o outro lado fica escuro."
      },
      images: {
        id: "images",
        title: "Imagens",
        intro: "Vamos montar um quadro visual simples.",
        explanation:
          "Pense em dois desenhos: no primeiro, sua cidade esta virada para o Sol (dia). No segundo, ela vira para o lado escuro (noite).",
        adaptiveExplanation:
          "Figura 1: Sol iluminando metade da Terra. Figura 2: a Terra gira e sua cidade muda de lado."
      },
      steps: {
        id: "steps",
        title: "Passo a passo",
        intro: "Vamos quebrar em passos curtos.",
        explanation:
          "1) A Terra gira. 2) Um lado recebe luz do Sol. 3) O outro lado fica sem luz. 4) Por isso existe dia e noite.",
        adaptiveExplanation: "Terra gira + luz do Sol em um lado = dia. Sem luz no outro lado = noite."
      }
    },
    activity: {
      title: "O principal motivo para existir dia e noite e:",
      options: [
        { id: "a", text: "A Terra gira", correct: true },
        { id: "b", text: "A Lua apaga o Sol" },
        { id: "c", text: "As nuvens mudam de cor" },
        { id: "d", text: "O vento empurra a luz" }
      ]
    }
  },
  {
    id: "plantas-crescem",
    title: "Como as plantas crescem",
    subtitle: "Luz, agua e cuidado ajudam a planta a crescer.",
    modes: {
      video: {
        id: "video",
        title: "Video",
        intro: "Vamos acompanhar o crescimento de uma semente.",
        explanation:
          "A planta precisa de agua, luz e solo. Com esses cuidados, ela cresce mais forte.",
        adaptiveExplanation:
          "Pense na planta como um ser vivo: ela precisa beber agua e receber luz para continuar viva e crescer."
      },
      images: {
        id: "images",
        title: "Imagens",
        intro: "Vamos visualizar cada etapa da planta.",
        explanation:
          "Primeiro a semente, depois broto pequeno, depois folhas maiores com sol e agua.",
        adaptiveExplanation:
          "Veja uma linha do tempo: semente -> broto -> planta com folhas. Cada fase precisa de agua e luz."
      },
      steps: {
        id: "steps",
        title: "Passo a passo",
        intro: "Vamos por partes, sem pressa.",
        explanation:
          "1) Plante a semente no solo. 2) Regue com cuidado. 3) Deixe pegar luz. 4) Ela cresce com o tempo.",
        adaptiveExplanation: "Semente + agua + luz + tempo = planta crescendo."
      }
    },
    activity: {
      title: "Para crescer melhor, a planta precisa principalmente de:",
      options: [
        { id: "a", text: "Luz e agua", correct: true },
        { id: "b", text: "Areia e tinta" },
        { id: "c", text: "Som alto" },
        { id: "d", text: "Gelo e vento" }
      ]
    }
  }
];

export function getTopicById(topicId) {
  return topics.find((topic) => topic.id === topicId) || topics[0];
}
