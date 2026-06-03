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
  Monitor,
  Phone,
  Stethoscope,
  TrendingUp,
  Users,
} from "lucide-react";

const metrics = [
  { value: "61,681", label: "training patients" },
  { value: "45", label: "input features" },
  { value: "41", label: "raw lab markers" },
  { value: "93.8%", label: "combined sensitivity" },
];

const platformModules = [
  {
    icon: Monitor,
    eyebrow: "Clinician workspace",
    title: "Doctor Dashboard",
    text: "Create surveys, assign follow-up periods, review submissions, and scan patient-level trend changes from one operational surface.",
  },
  {
    icon: Phone,
    eyebrow: "Daily check-ins",
    title: "Patient Mobile App",
    text: "Patients report symptoms, habits, activity, sleep, and assigned outcomes without waiting for the next hospital visit.",
  },
  {
    icon: BarChart3,
    eyebrow: "Sensitivity first",
    title: "ML Risk Layer",
    text: "Routine CBC and biochemistry values become model-ready features for risk-oriented monitoring and validation views.",
  },
  {
    icon: MessageCircle,
    eyebrow: "Grounded guidance",
    title: "RAG Assistant",
    text: "Retrieved medical context, project knowledge, and risk signals are composed into safer informational responses.",
  },
];

const careSignals = [
  "Most oncology follow-up data is still captured only during visits.",
  "Patient-reported outcomes are hard to compare when collected manually.",
  "Sleep, nutrition, symptoms, and well-being need continuity.",
  "Clinicians need dense summaries, not another disconnected spreadsheet.",
];

const workflow = [
  { label: "Assign", text: "Doctor creates a survey and follow-up period." },
  { label: "Report", text: "Patient completes daily and assigned forms." },
  { label: "Store", text: "Responses are centralized for review." },
  { label: "Analyze", text: "ML and longitudinal views highlight context." },
  { label: "Support", text: "RAG assistant answers with retrieved evidence." },
];

const modelFacts = [
  "Logistic Regression selected with AUC-ROC = 0.729.",
  "Decision threshold adjusted to 0.421 to prioritize sensitivity.",
  "BIA validation reached 96.6% sensitivity (225 / 233).",
  "Kolon Registry validation reached 88.7% sensitivity (110 / 124).",
  "False negatives were treated as the higher clinical risk.",
];

const assistantSteps = [
  "Question from doctor or patient",
  "Retrieval from verified project and medical knowledge",
  "ML risk score and trend context added when available",
  "LLM reasoning produces an informational response",
  "Clinical judgment remains the final decision layer",
];

function SystemMap() {
  return (
    <div className="system-map" aria-label="OncoFollow system architecture map">
      <div className="map-core">
        <HeartPulse size={34} />
        <strong>OncoFollow</strong>
        <span>continuous oncology follow-up</span>
      </div>
      <div className="map-ring" aria-hidden="true" />
      <div className="map-node node-doctor">
        <Stethoscope size={22} />
        <strong>Doctor</strong>
        <span>assigns & reviews</span>
      </div>
      <div className="map-node node-patient">
        <Users size={22} />
        <strong>Patient</strong>
        <span>reports daily context</span>
      </div>
      <div className="map-node node-data">
        <Database size={22} />
        <strong>Data Store</strong>
        <span>surveys, labs, trends</span>
      </div>
      <div className="map-node node-ml">
        <Activity size={22} />
        <strong>ML Layer</strong>
        <span>sensitivity-first risk</span>
      </div>
      <div className="map-node node-rag">
        <Brain size={22} />
        <strong>RAG</strong>
        <span>grounded support</span>
      </div>
    </div>
  );
}

function EvidenceChart() {
  return (
    <div className="evidence-panel" aria-label="Model validation sensitivity chart">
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
      <p>Threshold tuning favors catching cancer-related signals during screening support.</p>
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
        <a className="brand" href="#home" aria-label="OncoFollow home">
          <span>
            <HeartPulse size={21} />
          </span>
          <strong>OncoFollow</strong>
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#platform">Platform</a>
          <a href="#workflow">Workflow</a>
          <a href="#model">Model</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="home">
          <div className="hero-copy">
            <span className="eyebrow">Oncology follow-up platform</span>
            <h1>Continuous patient context, built for clinical review.</h1>
            <p>
              A graduation project that connects a doctor dashboard, patient mobile app,
              sensitivity-first ML analysis, and a RAG assistant into one follow-up workflow.
            </p>
            <div className="hero-actions">
              <a className="primary-action" href="#platform">
                <Monitor size={18} />
                Explore platform
              </a>
              <a className="secondary-action" href="#model">
                <TrendingUp size={18} />
                View validation
              </a>
            </div>
          </div>
          <SystemMap />
        </section>

        <section className="metric-strip" aria-label="Project metrics">
          {metrics.map((metric) => (
            <article key={metric.label}>
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </article>
          ))}
        </section>

        <section className="section problem-band" id="platform">
          <div className="section-intro">
            <span className="eyebrow">Monitoring gap</span>
            <h2>Designed around the part of oncology care that happens between visits.</h2>
          </div>
          <div className="signal-list">
            {careSignals.map((signal) => (
              <article key={signal}>
                <FileCheck2 size={20} />
                <span>{signal}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="section module-section">
          <div className="section-intro">
            <span className="eyebrow">Integrated system</span>
            <h2>Four surfaces, one clinical follow-up loop.</h2>
          </div>
          <div className="module-grid">
            {platformModules.map((module) => (
              <article className="module-card" key={module.title}>
                <module.icon size={26} />
                <span>{module.eyebrow}</span>
                <h3>{module.title}</h3>
                <p>{module.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="workflow-band" id="workflow">
          <div className="section-intro">
            <span className="eyebrow">Clinical workflow</span>
            <h2>From survey assignment to grounded support.</h2>
          </div>
          <div className="workflow-rail">
            {workflow.map((step, index) => (
              <article key={step.label}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{step.label}</strong>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section model-section" id="model">
          <div className="model-copy">
            <span className="eyebrow">ML-based risk analysis</span>
            <h2>Routine lab values become a sensitivity-first signal layer.</h2>
            <p>
              CBC and biochemistry markers, including engineered ratios such as NLR, NMR,
              PLR, and AGR, support risk-oriented monitoring without replacing clinical
              judgment.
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

        <section className="assistant-band">
          <div className="assistant-copy">
            <span className="eyebrow">RAG assistant</span>
            <h2>Not a generic chatbot. A grounded support layer.</h2>
            <p>
              The assistant retrieves verified knowledge, adds project and model context,
              then produces informational guidance that stays subordinate to clinical review.
            </p>
          </div>
          <div className="assistant-steps" aria-label="Assistant response flow">
            {assistantSteps.map((step, index) => (
              <article key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{step}</p>
              </article>
            ))}
          </div>
        </section>

        <footer>
          <div>
            <strong>OncoFollow</strong>
            <span>Patient App · Doctor Dashboard · ML Analysis · RAG Assistant</span>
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
