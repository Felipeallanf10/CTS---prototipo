# NeuroLearn - Prototipo Avancado (Quase MVP Visual)

Plataforma EdTech com foco em aprendizagem personalizada para alunos com TEA. Este prototipo simula um produto real com onboarding, dashboard, modulo adaptativo, atividade interativa e motor de adaptacao por comportamento.

## Tecnologias

- Next.js (App Router)
- React
- Tailwind CSS
- Framer Motion
- Lucide React

## O que foi implementado

- Onboarding inicial explicando a personalizacao.
- Dashboard do aluno com saudacao, progresso geral, continuar de onde parou e historico.
- Escolha de estilo de aprendizagem (Visual, Passo a passo, Interativo, Video).
- Modulo de Fracoes com conteudo adaptado por estilo e em etapas progressivas.
- Atividade interativa com:
  - multipla escolha,
  - arrastar e soltar simulado,
  - questao visual.
- Feedback imediato com mensagens humanizadas.
- Sistema de progresso animado com reforco positivo.
- Motor de adaptacao simulado com `learningStyle` e `errorCount`.

## Estrutura de pastas

```text
app/
  globals.css
  layout.jsx
  page.jsx

components/
  Button.jsx
  Card.jsx
  FeedbackBox.jsx
  LearningCard.jsx
  ProgressBar.jsx
  StepChips.jsx

lib/
  mockData.js
```

## Como rodar

1. Instalar dependencias:

```bash
npm install
```

2. Rodar em desenvolvimento:

```bash
npm run dev
```

3. Gerar build de producao:

```bash
npm run build
```

4. Subir servidor de producao local:

```bash
npm run start
```

## Logica de adaptacao (resumo)

No arquivo `app/page.jsx`, o motor usa dois estados principais:

- `learningStyle`: estilo atual de aprendizagem.
- `errorCount`: quantidade de erros acumulados.

Quando o aluno erra uma atividade:

1. `errorCount` aumenta.
2. O sistema escolhe automaticamente um novo estilo via `adaptationMap`.
3. O fluxo volta para o modulo com nova abordagem.
4. Exibe feedback empatico: "Tudo bem errar, vamos tentar de outro jeito".

Isso demonstra claramente o conceito: o sistema se adapta ao aluno, nao o contrario.
