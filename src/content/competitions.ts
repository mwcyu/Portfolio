import type { Chapter } from "./types";

export const competitions: Chapter = {
  slug: "competitions",
  title: "Competitions",
  themePrefix: "co",
  color: "#36614d",
  art: "waves",
  line: "An RF signal classifier and a clinical feedback assistant",
  meta: {
    title: "Competitions",
    description:
      "An RF signal classifier that won the Red Team DefTech Hackathon kickoff, and a clinical feedback assistant in production.",
  },
  hero: {
    lead: "Two projects built against a deadline and judged by strangers.",
    pill: "1st place and 3rd of 12",
  },
  sections: [
    {
      type: "statement",
      title: "Applied ML on live radio signals, and an assistant nurses actually use",
      text: "One is a machine-learning pipeline for a defence hackathon. The other is a RAG assistant I led a team of eight to build for BCIT’s School of Health Sciences.",
    },
    {
      type: "row",
      art: "waves",
      title: ["RF signal", "classifier"],
      body: "Live radio IQ data streamed from an API at 10 million samples a second. The system names each signal type, flags signals it was never trained on, and groups unlabelled hostile signals it discovers on its own. I built the full ML pipeline; our team took first at the Vancouver kickoff of the Red Team DefTech Hackathon and competed at the national Grand Finals in Ottawa in November 2026.",
      made: "Python, PyTorch, scikit-learn, NumPy, Jupyter",
      fact: "1st place, Vancouver kickoff",
    },
    {
      type: "list",
      title: "How it works",
      items: [
        { term: "Classification", detail: "A weighted ensemble of five models (a 1D CNN, random forest, SVM, gradient boosting and an MLP), 100% accurate on the competition’s live data." },
        { term: "Novelty detection", detail: "An autoencoder and a one-class SVM flag signals unlike anything in training, instead of forcing them into a known class." },
        { term: "Discovery", detail: "K-Means over 23 engineered features, with physics-based rules to name each cluster." },
        { term: "Better data", detail: "Synthesized AM-radio examples fixed a class the model kept getting wrong, instead of just making the model bigger." },
      ],
    },
    { type: "bleed", art: "cluster" },
    {
      type: "row",
      id: "clinical-feedback-helper",
      art: "bubble",
      title: ["Clinical", "feedback helper"],
      body: "Nursing preceptors write feedback for students mapped to four BCCNM standards of practice. The assistant asks follow-ups only when feedback lacks concrete examples, retrieves improvement strategies from a Pinecone index chunked by standard, and an LLM pass strips names before anything is stored. After three rounds of testing with more than 25 people it runs about 100 sessions a month, and it has been handed to the next team.",
      made: "n8n, Pinecone, Supabase, few-shot prompting",
      fact: "3rd of 12, in production",
      whose: "Team and technical lead, team of eight",
      alt: true,
    },
  ],
  next: "side-projects",
};
