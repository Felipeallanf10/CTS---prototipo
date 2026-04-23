"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BrainCircuit, CirclePlay, Gamepad2, ImageIcon, ListChecks, Video } from "lucide-react";
import Button from "../components/Button";
import Card from "../components/Card";
import FeedbackBox from "../components/FeedbackBox";
import LearningCard from "../components/LearningCard";
import ProgressBar from "../components/ProgressBar";
import StepChips from "../components/StepChips";
import { adaptationMap, moduleByStyle, questions, styles } from "../lib/mockData";

const iconByStyle = {
  visual: ImageIcon,
  steps: ListChecks,
  interactive: Gamepad2,
  video: Video
};

const stages = ["onboarding", "dashboard", "style", "module", "activity"];

const transitions = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 }
};

export default function HomePage() {
  const [studentName] = useState("Joao");
  const [stage, setStage] = useState("onboarding");
  const [learningStyle, setLearningStyle] = useState("visual");
  const [errorCount, setErrorCount] = useState(0);
  const [progress, setProgress] = useState(28);
  const [history, setHistory] = useState([
    { id: 1, topic: "Numeros naturais", result: "Concluido", score: 90 },
    { id: 2, topic: "Sequencias", result: "Em progresso", score: 64 }
  ]);
  const [moduleStep, setModuleStep] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [dragValue, setDragValue] = useState("");
  const [feedback, setFeedback] = useState({ type: "info", message: "Escolha um estilo para comecar com seguranca." });

  const currentStageIndex = stages.indexOf(stage);
  const activeStyle = styles.find((style) => style.id === learningStyle) || styles[0];
  const Icon = iconByStyle[learningStyle] || CirclePlay;
  const activeQuestion = questions[questionIndex];

  const adaptiveTip = useMemo(() => {
    if (errorCount === 0) {
      return "Voce esta indo bem. Continue no seu ritmo.";
    }

    if (errorCount === 1) {
      return "Ajustamos o formato para apoiar melhor a compreensao.";
    }

    return "Tudo bem errar, vamos tentar de outro jeito. O sistema esta se adaptando a voce.";
  }, [errorCount]);

  const onChooseStyle = (styleId) => {
    setLearningStyle(styleId);
    setFeedback({ type: "info", message: `Estilo ${styleId} selecionado. Vamos iniciar o modulo de fracoes.` });
  };

  const advanceModule = () => {
    if (moduleStep < moduleByStyle[learningStyle].length - 1) {
      setModuleStep((prev) => prev + 1);
      return;
    }

    setProgress((prev) => Math.min(100, prev + 12));
    setStage("activity");
    setFeedback({ type: "info", message: "Agora vamos praticar com atividades interativas." });
  };

  const switchApproach = () => {
    const nextStyle = adaptationMap[learningStyle];
    setLearningStyle(nextStyle);
    setModuleStep(0);
    setStage("module");
    setFeedback({
      type: "error",
      message: "Tudo bem errar, vamos tentar de outro jeito. Ajustamos a explicacao automaticamente."
    });
  };

  const handleWrongAnswer = () => {
    setErrorCount((prev) => prev + 1);
    switchApproach();
  };

  const handleCorrectAnswer = () => {
    setFeedback({ type: "success", message: "Excelente! Voce acertou. Continue assim, voce esta evoluindo!" });
    setProgress((prev) => Math.min(100, prev + 18));

    if (questionIndex < questions.length - 1) {
      setQuestionIndex((prev) => prev + 1);
      setDragValue("");
      return;
    }

    setHistory((prev) => [
      { id: Date.now(), topic: "Fracoes", result: "Concluido", score: Math.max(60, 100 - errorCount * 10) },
      ...prev
    ]);
    setStage("dashboard");
  };

  const answerMultiple = (isCorrect) => {
    if (isCorrect) {
      handleCorrectAnswer();
    } else {
      handleWrongAnswer();
    }
  };

  const onDropDrag = () => {
    const right = dragValue === "1/2";
    if (right) {
      handleCorrectAnswer();
    } else {
      handleWrongAnswer();
    }
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-6 px-5 py-7 sm:px-8">
      <header className="rounded-2xl border border-white/70 bg-white/80 p-5 shadow-md backdrop-blur">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold text-textMain">NeuroLearn</h1>
            <p className="text-sm text-slate-600">Aprendizagem personalizada para TEA</p>
          </div>
          <div className="rounded-full bg-lilacSoft px-4 py-2 text-sm font-semibold text-accentLilac">
            Modo ativo: {activeStyle.title}
          </div>
        </div>

        <ProgressBar value={progress} label="Progresso geral" />
        <p className="mt-3 text-sm font-medium text-accentGreen">Voce esta evoluindo!</p>
      </header>

      <StepChips current={Math.max(0, currentStageIndex)} />

      <AnimatePresence mode="wait">
        <motion.section
          key={stage}
          variants={transitions}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.25 }}
          className="space-y-5"
        >
          {stage === "onboarding" && (
            <Card className="mx-auto max-w-3xl bg-white/95">
              <div className="flex items-start gap-4">
                <div className="rounded-2xl bg-skySoft p-3 text-accentBlue">
                  <BrainCircuit size={28} aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-textMain">Bem-vindo ao NeuroLearn</h2>
                  <p className="mt-2 text-slate-700">
                    Aqui o sistema se adapta ao aluno em tempo real. Se houver dificuldade, mudamos a forma de ensinar automaticamente.
                  </p>
                </div>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl bg-skySoft p-4 text-sm text-slate-700">Escolha do estilo de aprendizagem</div>
                <div className="rounded-xl bg-lilacSoft p-4 text-sm text-slate-700">Motor adaptativo com empatia</div>
                <div className="rounded-xl bg-mintSoft p-4 text-sm text-slate-700">Progresso com reforco positivo</div>
              </div>
              <div className="mt-6">
                <Button onClick={() => setStage("dashboard")} className="min-w-56">
                  Iniciar jornada
                </Button>
              </div>
            </Card>
          )}

          {stage === "dashboard" && (
            <div className="grid gap-5 lg:grid-cols-3">
              <Card className="lg:col-span-2">
                <h2 className="text-2xl font-bold text-textMain">Ola, {studentName} 👋</h2>
                <p className="mt-2 text-slate-600">Vamos continuar sua trilha de fracoes com passos curtos e claros.</p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <p className="text-sm text-slate-500">Modulo atual</p>
                    <p className="mt-1 text-lg font-semibold text-textMain">Fracoes basicas</p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <p className="text-sm text-slate-500">Erros recentes</p>
                    <p className="mt-1 text-lg font-semibold text-textMain">{errorCount}</p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Button onClick={() => setStage("style")}>Escolher estilo</Button>
                  <Button variant="secondary" onClick={() => setStage("module")}>Continuar de onde parou</Button>
                </div>
              </Card>

              <Card>
                <h3 className="text-lg font-semibold text-textMain">Historico</h3>
                <ul className="mt-4 space-y-3">
                  {history.map((entry) => (
                    <li key={entry.id} className="rounded-xl border border-slate-200 p-3">
                      <p className="font-semibold text-textMain">{entry.topic}</p>
                      <p className="text-sm text-slate-600">{entry.result}</p>
                      <p className="text-sm font-medium text-accentBlue">Pontuacao: {entry.score}%</p>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          )}

          {stage === "style" && (
            <Card>
              <h2 className="text-2xl font-bold text-textMain">Escolha seu estilo de aprendizagem</h2>
              <p className="mt-2 text-slate-600">Sua escolha muda o formato do modulo e das atividades seguintes.</p>

              <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {styles.map((style) => (
                  <LearningCard
                    key={style.id}
                    title={style.title}
                    description={style.description}
                    badge={style.badge}
                    selected={learningStyle === style.id}
                    onClick={() => onChooseStyle(style.id)}
                  />
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button variant="secondary" onClick={() => setStage("dashboard")}>Voltar</Button>
                <Button onClick={() => setStage("module")}>Ir para modulo <ArrowRight size={18} className="ml-2 inline" /></Button>
              </div>
            </Card>
          )}

          {stage === "module" && (
            <div className="grid gap-5 lg:grid-cols-3">
              <Card className="lg:col-span-2">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-skySoft px-4 py-2 text-sm font-semibold text-accentBlue">
                  <Icon size={16} aria-hidden="true" />
                  Estilo ativo: {activeStyle.title}
                </div>
                <h2 className="text-2xl font-bold text-textMain">Modulo: Fracoes</h2>
                <p className="mt-2 text-slate-600">Conteudo progressivo em pequenas etapas para reduzir sobrecarga cognitiva.</p>

                <div className="mt-5 rounded-2xl bg-lilacSoft p-5">
                  <p className="text-sm font-semibold text-accentLilac">Etapa {moduleStep + 1}</p>
                  <p className="mt-2 text-lg leading-relaxed text-slate-800">{moduleByStyle[learningStyle][moduleStep]}</p>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Button variant="secondary" onClick={() => setStage("style")}>Trocar estilo</Button>
                  <Button onClick={advanceModule}>Proxima etapa</Button>
                </div>
              </Card>

              <Card>
                <h3 className="text-lg font-semibold text-textMain">Adaptacao ativa</h3>
                <p className="mt-3 text-sm text-slate-600">{adaptiveTip}</p>
                <div className="mt-4 rounded-2xl bg-mintSoft p-4 text-sm font-medium text-slate-700">
                  Erros acumulados: {errorCount}
                </div>
                <div className="mt-3 rounded-2xl bg-skySoft p-4 text-sm font-medium text-slate-700">
                  Proximo ajuste automatico: {adaptationMap[learningStyle]}
                </div>
              </Card>
            </div>
          )}

          {stage === "activity" && (
            <Card>
              <h2 className="text-2xl font-bold text-textMain">Atividade interativa</h2>
              <p className="mt-1 text-sm font-medium text-slate-500">Questao {questionIndex + 1} de {questions.length}</p>
              <p className="mt-4 text-lg text-slate-700">{activeQuestion.prompt}</p>

              {activeQuestion.type === "multiple" && (
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {activeQuestion.options.map((option) => (
                    <Button
                      key={option.id}
                      variant="secondary"
                      className="h-full text-left"
                      onClick={() => answerMultiple(option.correct)}
                    >
                      {option.label}
                    </Button>
                  ))}
                </div>
              )}

              {activeQuestion.type === "drag" && (
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  <div className="space-y-3">
                    {activeQuestion.draggableItems.map((item) => (
                      <div
                        key={item.id}
                        draggable
                        onDragStart={(event) => {
                          event.dataTransfer.setData("text/plain", item.label);
                          setDragValue(item.label);
                        }}
                        onClick={() => setDragValue(item.label)}
                        className={`cursor-grab rounded-2xl border p-4 font-semibold ${
                          dragValue === item.label ? "border-accentBlue bg-skySoft" : "border-slate-200 bg-white"
                        }`}
                      >
                        {item.label}
                      </div>
                    ))}
                  </div>

                  <div
                    onDragOver={(event) => event.preventDefault()}
                    onDrop={(event) => {
                      event.preventDefault();
                      const dropped = event.dataTransfer.getData("text/plain");
                      setDragValue(dropped);
                      window.setTimeout(onDropDrag, 150);
                    }}
                    className="flex min-h-40 items-center justify-center rounded-2xl border-2 border-dashed border-accentBlue bg-skySoft p-4 text-center"
                  >
                    <div>
                      <p className="font-semibold text-textMain">{activeQuestion.targetLabel}</p>
                      <p className="mt-2 text-sm text-slate-600">Selecionado: {dragValue || "nenhum"}</p>
                      <Button className="mt-3" onClick={onDropDrag}>
                        Confirmar escolha
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {activeQuestion.type === "image" && (
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {activeQuestion.options.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => answerMultiple(option.correct)}
                      className="rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:border-accentBlue hover:bg-skySoft"
                    >
                      <p className="text-2xl" aria-hidden="true">{option.visual}</p>
                      <p className="mt-2 font-semibold text-textMain">{option.label}</p>
                    </button>
                  ))}
                </div>
              )}

              <div className="mt-6">
                <FeedbackBox type={feedback.type} message={feedback.message} />
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button variant="secondary" onClick={() => setStage("module")}>Revisar modulo</Button>
                <Button onClick={() => setStage("dashboard")}>Voltar ao dashboard</Button>
              </div>
            </Card>
          )}
        </motion.section>
      </AnimatePresence>
    </main>
  );
}
