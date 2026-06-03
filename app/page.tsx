import {
  Activity,
  BarChart3,
  Brain,
  ClipboardList,
  Database,
  FileCheck2,
  HeartPulse,
  MessageCircle,
  Microscope,
  Phone,
  Search,
  Sparkles,
  Users,
} from "lucide-react";

const metrics = [
  { value: "61,681", label: "training patients" },
  { value: "45", label: "input features" },
  { value: "41", label: "raw lab markers" },
  { value: "93.8%", label: "combined sensitivity" },
];

const motivationPoints = [
  "Oncology patients spend most of the follow-up period outside the hospital.",
  "Daily symptoms, nutrition, sleep, activity, and well-being can change before the next visit.",
  "Manual survey collection makes patient-reported outcomes hard to store, compare, and reuse.",
  "Patients need a supportive mobile experience, while clinicians need structured context.",
];

const projectParts = [
  {
    icon: Phone,
    eyebrow: "Primary product",
    title: "Mobile app for patients",
    text: "Patients use the app to complete assigned surveys, record daily health data, and ask oncology-related questions through the assistant.",
  },
  {
    icon: MessageCircle,
    eyebrow: "Main contribution",
    title: "LLM chatbot",
    text: "The chatbot is the central interaction layer. It receives patient or doctor questions and produces contextual answers using retrieval and model signals.",
  },
  {
    icon: Search,
    eyebrow: "Grounding mechanism",
    title: "RAG pipeline",
    text: "The system retrieves relevant medical/project knowledge and similar context before constructing the prompt sent to the LLM.",
  },
  {
    icon: BarChart3,
    eyebrow: "ML support",
    title: "Risk signal layer",
    text: "Routine CBC and biochemistry markers are processed by a machine learning model and used as additional context for the assistant.",
  },
];

const chatbotFlow = [
  { label: "Input", text: "Patient question, survey answers, symptoms, and available lab values enter the mobile app." },
  { label: "Retrieve", text: "RAG searches medical knowledge, project documents, and relevant stored patient context." },
  { label: "Predict", text: "The ML model produces sensitivity-first risk signals from routine laboratory markers." },
  { label: "Augment", text: "Retrieved chunks and ML outputs are added to the user question as structured context." },
  { label: "Respond", text: "The LLM generates a grounded, supportive chatbot answer for the mobile app." },
];

const modelFacts = [
  "Logistic Regression was selected with AUC-ROC = 0.729.",
  "The decision threshold was adjusted to 0.421 to prioritize sensitivity.",
  "BIA validation reached 96.6% sensitivity (225 / 233).",
  "Kolon Registry validation reached 88.7% sensitivity (110 / 124).",
  "The model output is not a diagnosis; it is used as contextual support for the chatbot.",
];

const ragSteps = [
  "Collect medical literature, clinical notes, project documentation, survey data, and lab-based ML outputs.",
  "Pre-process and chunk text so relevant knowledge can be retrieved in smaller units.",
  "Create embeddings for text knowledge and structured numerical context where applicable.",
  "Store embeddings and metadata in a vector database as the knowledge base.",
  "Retrieve relevant chunks when a patient or doctor asks a question.",
  "Build an augmented prompt that combines the query, retrieved context, and ML risk signals.",
  "Send the prompt to the LLM chatbot and return a grounded mobile-app response.",
];

const teamMembers = [
  "Mustafa Furkan Ateş",
  "Ahmet Şeref Eker",
  "Selim Özçelik",
  "Ata Seraç Ersem",
];

function ArchitectureDiagram() {
  return (
    <div className="system-map" aria-label="RAG and machine learning supported LLM chatbot architecture">
      <div className="map-core">
        <MessageCircle size={34} />
        <strong>LLM Chatbot</strong>
        <span>the main interaction layer in the mobile app</span>
      </div>
      <div className="map-ring" aria-hidden="true" />
      <div className="map-node node-doctor">
        <Phone size={22} />
        <strong>Mobile App</strong>
        <span>questions, surveys, daily logs</span>
      </div>
      <div className="map-node node-patient">
        <Database size={22} />
        <strong>Vector DB</strong>
        <span>retrieved knowledge chunks</span>
      </div>
      <div className="map-node node-data">
        <Microscope size={22} />
        <strong>Medical Data</strong>
        <span>literature, surveys, labs</span>
      </div>
      <div className="map-node node-ml">
        <Activity size={22} />
        <strong>ML Model</strong>
        <span>risk signal context</span>
      </div>
      <div className="map-node node-rag">
        <Brain size={22} />
        <strong>RAG Layer</strong>
        <span>retrieval + prompt construction</span>
      </div>
    </div>
  );
}

function EvidenceChart() {
  return (
    <div className="evidence-panel" aria-label="Machine learning validation sensitivity chart">
      <div className="panel-label">
        <Microscope size={18} />
        Validation summary
      </div>
      <div className="chart-row">
        <span>BIA Study</span>
        <div aria-hidden="true">
          <i style={{ width: "96.6%" }} />
        </div>
        <b>96.6%</b>
      </div>
      <div className="chart-row">
        <span>Kolon Registry</span>
        <div aria-hidden="true">
          <i style={{ width: "88.7%" }} />
        </div>
        <b>88.7%</b>
      </div>
      <p>
        The machine learning layer is used to enrich chatbot context, not to replace clinical
        diagnosis or medical judgment.
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="A Mobile App For Oncology Patients home">
          <span>
            <HeartPulse size={21} />
          </span>
          <strong>A Mobile App For Oncology Patients</strong>
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#motivation">Motivation</a>
          <a href="#chatbot">Chatbot</a>
          <a href="#rag">RAG</a>
          <a href="#model">ML Model</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="home">
          <div className="hero-copy">
            <span className="eyebrow">Graduation project</span>
            <h1>A Mobile App For Oncology Patients</h1>
            <p>
              This project presents a mobile application for oncology follow-up. Its core
              feature is an LLM chatbot that uses RAG to retrieve grounded medical context and
              uses machine-learning risk signals from routine lab data to support more
              contextual answers.
            </p>
            <div className="hero-actions">
              <a className="primary-action" href="#chatbot">
                <MessageCircle size={18} />
                LLM chatbot flow
              </a>
              <a className="secondary-action" href="#rag">
                <Search size={18} />
                RAG architecture
              </a>
            </div>
          </div>
          <ArchitectureDiagram />
        </section>

        <section className="metric-strip" aria-label="Machine learning dataset and validation metrics">
          {metrics.map((metric) => (
            <article key={metric.label}>
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </article>
          ))}
        </section>

        <section className="section problem-band" id="motivation">
          <div className="section-intro">
            <span className="eyebrow">Motivation</span>
            <h2>Why a mobile oncology follow-up app is needed</h2>
            <p>
              The project starts from a practical problem: oncology follow-up does not only
              happen inside the hospital. A mobile app can keep patient-reported outcomes,
              daily health changes, and assistant interactions in one continuous workflow.
            </p>
          </div>
          <div className="signal-list">
            {motivationPoints.map((signal) => (
              <article key={signal}>
                <FileCheck2 size={20} />
                <span>{signal}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="section module-section">
          <div className="section-intro">
            <span className="eyebrow">Project components</span>
            <h2>The mobile app is supported by LLM, RAG, and ML layers.</h2>
            <p>
              Instead of presenting a generic product page, this site explains the actual
              graduation project architecture: what the patient uses, how the chatbot works,
              how retrieval grounds the answer, and how ML contributes extra risk context.
            </p>
          </div>
          <div className="module-grid">
            {projectParts.map((part) => (
              <article className="module-card" key={part.title}>
                <part.icon size={26} />
                <span>{part.eyebrow}</span>
                <h3>{part.title}</h3>
                <p>{part.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="workflow-band" id="chatbot">
          <div className="section-intro">
            <span className="eyebrow">Core workflow</span>
            <h2>How the LLM chatbot answers inside the mobile app</h2>
            <p>
              The chatbot is the most important part of the system. It does not answer only
              from the raw user question; it receives retrieved knowledge and ML-supported
              risk context before generation.
            </p>
          </div>
          <div className="workflow-rail">
            {chatbotFlow.map((step, index) => (
              <article key={step.label}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{step.label}</strong>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="assistant-band" id="rag">
          <div className="assistant-copy">
            <span className="eyebrow">RAG architecture</span>
            <h2>Retrieval turns the chatbot from generic LLM output into grounded support.</h2>
            <p>
              The RAG layer organizes medical literature, project context, patient follow-up
              data, and ML outputs into retrievable knowledge. When the user asks a question,
              the system retrieves relevant chunks and injects them into the LLM prompt.
            </p>
          </div>
          <div className="assistant-steps" aria-label="RAG architecture steps">
            {ragSteps.map((step, index) => (
              <article key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{step}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section model-section" id="model">
          <div className="model-copy">
            <span className="eyebrow">Machine learning support</span>
            <h2>Routine lab values become extra context for the LLM chatbot.</h2>
            <p>
              CBC and biochemistry markers, including engineered ratios such as NLR, NMR,
              PLR, and AGR, are processed by the ML layer. The resulting risk signal is then
              used as one more structured input while constructing the chatbot prompt.
            </p>
            <div className="fact-list">
              {modelFacts.map((fact) => (
                <article key={fact}>
                  <ClipboardList size={18} />
                  <span>{fact}</span>
                </article>
              ))}
            </div>
          </div>
          <EvidenceChart />
        </section>

        <section className="section closing-section">
          <div className="section-intro">
            <span className="eyebrow">Final system</span>
            <h2>The result is a patient-facing mobile app with an oncology-focused assistant.</h2>
            <p>
              The final application combines daily patient follow-up, survey collection, a
              RAG-supported LLM chatbot, and ML-based laboratory risk analysis. The goal is
              not to replace doctors, but to make oncology follow-up data easier to collect,
              organize, and explain during the period between clinical visits.
            </p>
          </div>
          <div className="closing-note">
            <Sparkles size={22} />
            <strong>Main emphasis:</strong>
            <span>
              the LLM chatbot is the central feature; RAG grounds its answers, and machine
              learning adds patient-specific risk context.
            </span>
          </div>
        </section>

        <section className="section team-section" id="team">
          <div className="section-intro">
            <span className="eyebrow">Team</span>
            <h2>Project team and advisor</h2>
          </div>
          <div className="team-layout">
            <article className="team-card">
              <Users size={24} />
              <span>Team members</span>
              <div className="team-list">
                {teamMembers.map((member) => (
                  <strong key={member}>{member}</strong>
                ))}
              </div>
            </article>
            <article className="team-card advisor-card">
              <HeartPulse size={24} />
              <span>Advisor</span>
              <strong>Prof. Dr. Pınar Duygulu Şahin</strong>
              <p>Hacettepe University · Department of Computer Engineering</p>
            </article>
          </div>
        </section>

        <footer>
          <div>
            <strong>A Mobile App For Oncology Patients</strong>
            <span>Mobile App · LLM Chatbot · RAG Architecture · ML Risk Signals</span>
          </div>
          <p>
            Hacettepe University · Department of Computer Engineering · Advisor: Prof. Dr.
            Pınar Duygulu Şahin
          </p>
        </footer>
      </main>
    </>
  );
}
