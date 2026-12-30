import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  CircleAlert,
  Code2,
  Database,
  Github,
  Layers3,
  LockKeyhole,
  Server,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import "./SentinelCaseStudy.css";

const metrics = [
  {
    value: "0.9984",
    label: "ROC-AUC",
    description:
      "Discrimination between legitimate and fraudulent transactions.",
  },
  {
    value: "0.9220",
    label: "PR-AUC",
    description: "Precision-recall performance on an imbalanced dataset.",
  },
  {
    value: "0.97",
    label: "Precision",
    description: "Proportion of flagged transactions that were fraudulent.",
  },
  {
    value: "0.82",
    label: "Recall",
    description: "Proportion of fraudulent transactions detected.",
  },
];

const features = [
  {
    icon: Database,
    title: "Batch analysis",
    description:
      "Upload transaction CSV files up to 50 MB and analyze multiple transactions through the fraud detection model.",
  },
  {
    icon: ShieldCheck,
    title: "Single transaction analysis",
    description:
      "Submit an individual transaction using the required 30 numerical features and receive a classification prediction.",
  },
  {
    icon: Layers3,
    title: "Result management",
    description:
      "Retrieve analysis results and download the complete results or transactions classified as fraudulent.",
  },
  {
    icon: LockKeyhole,
    title: "Temporary result retention",
    description:
      "Analysis results are retained for 30 minutes. A background cleanup process runs every 60 seconds to remove expired records.",
  },
];

const technologies = [
  {
    category: "Backend",
    items: ["Python", "FastAPI", "Pydantic", "NumPy", "Pandas"],
  },
  {
    category: "Machine Learning",
    items: ["Scikit-learn", "Random Forest", "Joblib"],
  },
  {
    category: "Frontend",
    items: ["React", "TypeScript", "Vite", "Lucide React"],
  },
  {
    category: "Infrastructure",
    items: ["Docker", "GitHub Actions", "GitHub Container Registry", "Render"],
  },
];

const endpoints = [
  {
    method: "GET",
    path: "/api/v1/health",
    description: "Check API health.",
  },
  {
    method: "POST",
    path: "/api/v1/analyze/batch",
    description: "Analyze an uploaded transaction CSV.",
  },
  {
    method: "POST",
    path: "/api/v1/analyze/single",
    description: "Analyze one transaction.",
  },
  {
    method: "GET",
    path: "/api/v1/results/{id}",
    description: "Retrieve stored analysis results.",
  },
  {
    method: "GET",
    path: "/api/v1/download",
    description: "Download analysis results.",
  },
  {
    method: "GET",
    path: "/api/v1/download/fraud",
    description: "Download transactions classified as fraudulent.",
  },
  {
    method: "GET",
    path: "/api/v1/sample/preview",
    description: "Preview the built-in sample transaction data.",
  },
  {
    method: "POST",
    path: "/api/v1/analyze/sample",
    description: "Analyze the built-in sample transaction data.",
  },
];

function SectionHeading({
  number,
  eyebrow,
  title,
}: {
  number: string;
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="sentinel-case-section-heading">
      <span className="sentinel-case-section-number">{number}</span>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
    </div>
  );
}

export function SentinelCaseStudy() {
  return (
    <article className="sentinel-case-study">
      <div className="sentinel-case-container container">
        <a className="sentinel-case-back" href="/#projects">
          <ArrowLeft size={17} aria-hidden="true" />
          Back to projects
        </a>

        <header className="sentinel-case-hero">
          <div className="sentinel-case-hero-topline">
            <span className="eyebrow">Project file · 001</span>
            <span className="sentinel-case-status">
              <span />
              Completed
            </span>
          </div>

          <div className="sentinel-case-hero-content">
            <div className="sentinel-case-title-block">
              <p className="sentinel-case-kicker eyebrow">
                Machine Learning / Financial Technology
              </p>

              <h1>
                Sentinel<span>.</span>
              </h1>

              <p className="sentinel-case-subtitle">
                A machine-learning system for detecting potentially fraudulent
                credit-card transactions.
              </p>

              <p className="sentinel-case-introduction">
                Sentinel processes transaction data through a trained
                classification model, identifies potentially fraudulent activity
                and makes predictions accessible through a web application.
              </p>

              <div className="sentinel-case-hero-actions">
                <a
                  className="sentinel-case-primary-link"
                  href="https://sentinel-v2-z9xz.onrender.com/app"
                  target="_blank"
                  rel="noreferrer"
                >
                  Open live application
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>

                <a
                  className="sentinel-case-secondary-link"
                  href="https://github.com/SakshamYadav1000/Sentinel"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={18} aria-hidden="true" />
                  Source code
                </a>
              </div>
            </div>

            <div className="sentinel-case-emblem" aria-hidden="true">
              <div className="sentinel-case-emblem-orbit">
                <div className="sentinel-case-emblem-core">
                  <ShieldCheck size={66} strokeWidth={1.3} />
                </div>
              </div>
              <span>FRAUD DETECTION SYSTEM</span>
              <span>CLASSIFICATION MODEL · V2</span>
            </div>
          </div>

          <div className="sentinel-case-hero-footer">
            <span>VERSION 02</span>
            <span>PYTHON · MACHINE LEARNING · WEB APPLICATION</span>
            <span>CASE FILE 001</span>
          </div>
        </header>

        <section className="sentinel-case-overview">
          <div>
            <p className="eyebrow">At a glance</p>
            <h2>Project overview.</h2>
          </div>

          <div className="sentinel-case-overview-grid">
            <div>
              <span className="eyebrow">01 / Domain</span>
              <strong>FinTech</strong>
            </div>
            <div>
              <span className="eyebrow">02 / Type</span>
              <strong>ML Web Application</strong>
            </div>
            <div>
              <span className="eyebrow">03 / Model</span>
              <strong>Random Forest</strong>
            </div>
            <div>
              <span className="eyebrow">04 / Version</span>
              <strong>Sentinel v2</strong>
            </div>
          </div>
        </section>

        <section className="sentinel-case-section">
          <SectionHeading
            number="01"
            eyebrow="The challenge"
            title="The problem."
          />

          <div className="sentinel-case-two-column">
            <div className="sentinel-case-copy">
              <p className="sentinel-case-lead">
                Fraud detection is not simply a classification problem. It is a
                problem of identifying rare, high-impact events within a much
                larger volume of legitimate activity.
              </p>

              <p>
                Credit-card transaction datasets are highly imbalanced.
                Fraudulent transactions represent only a small fraction of the
                total data, making accuracy alone an insufficient measure of
                model performance.
              </p>

              <p>
                A useful detection system must identify suspicious transactions
                while controlling false positives and providing a practical way
                to inspect its predictions.
              </p>
            </div>

            <div className="sentinel-case-challenge-panel">
              <CircleAlert size={28} aria-hidden="true" />
              <span className="eyebrow">Core challenge</span>
              <strong>
                Detect the rare cases without losing sight of the majority.
              </strong>
              <p>
                Class imbalance makes precision, recall and precision-recall
                performance particularly important.
              </p>
            </div>
          </div>
        </section>

        <section className="sentinel-case-section">
          <SectionHeading
            number="02"
            eyebrow="The implementation"
            title="The solution."
          />

          <p className="sentinel-case-lead sentinel-case-wide-copy">
            Sentinel combines a trained Random Forest classifier with a FastAPI
            service and a React interface to provide transaction analysis
            through batch and single-transaction input modes.
          </p>

          <div className="sentinel-case-features">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <article className="sentinel-case-feature" key={feature.title}>
                  <span className="sentinel-case-feature-number">
                    0{index + 1}
                  </span>
                  <Icon size={25} aria-hidden="true" />
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="sentinel-case-section">
          <SectionHeading
            number="03"
            eyebrow="System design"
            title="Architecture."
          />

          <p className="sentinel-case-wide-copy">
            The application separates the user interface, API layer and
            machine-learning inference into distinct responsibilities.
          </p>

          <div className="sentinel-case-architecture">
            <div className="sentinel-case-architecture-node">
              <Code2 size={27} aria-hidden="true" />
              <span className="eyebrow">Presentation layer</span>
              <strong>React + TypeScript</strong>
              <p>Transaction input, analysis controls and results interface.</p>
            </div>

            <div className="sentinel-case-architecture-connector">
              <span>HTTP / JSON</span>
              <ArrowUpRight size={21} aria-hidden="true" />
            </div>

            <div className="sentinel-case-architecture-node">
              <Server size={27} aria-hidden="true" />
              <span className="eyebrow">API layer</span>
              <strong>FastAPI</strong>
              <p>
                Request validation, transaction processing and API responses.
              </p>
            </div>

            <div className="sentinel-case-architecture-connector">
              <span>Validated features</span>
              <ArrowUpRight size={21} aria-hidden="true" />
            </div>

            <div className="sentinel-case-architecture-node">
              <Workflow size={27} aria-hidden="true" />
              <span className="eyebrow">Inference layer</span>
              <strong>Random Forest</strong>
              <p>
                Loads the trained model and generates transaction predictions.
              </p>
            </div>
          </div>

          <div className="sentinel-case-architecture-note">
            <Database size={20} aria-hidden="true" />
            <p>
              Analysis results are temporarily retained by the API and made
              available through result retrieval and download endpoints. Expired
              results are removed by periodic cleanup.
            </p>
          </div>
        </section>

        <section className="sentinel-case-section">
          <SectionHeading
            number="04"
            eyebrow="Backend implementation"
            title="API design."
          />

          <p className="sentinel-case-wide-copy">
            The FastAPI backend exposes endpoints for health checks, transaction
            analysis, result retrieval, sample-data operations and CSV
            downloads.
          </p>

          <div className="sentinel-case-endpoints">
            <div className="sentinel-case-endpoints-heading">
              <span className="eyebrow">API reference</span>
              <span className="eyebrow">Base path: /api/v1</span>
            </div>

            {endpoints.map((endpoint) => (
              <div className="sentinel-case-endpoint" key={endpoint.path}>
                <span
                  className={`sentinel-case-method sentinel-case-method--${endpoint.method.toLowerCase()}`}
                >
                  {endpoint.method}
                </span>
                <code>{endpoint.path}</code>
                <span>{endpoint.description}</span>
              </div>
            ))}
          </div>

          <p className="sentinel-case-footnote">
            CSV uploads are limited to 50 MB. The sample-data workflow provides
            an in-app preview and analysis without requiring a separate sample
            CSV download.
          </p>
        </section>

        <section className="sentinel-case-section">
          <SectionHeading
            number="05"
            eyebrow="Machine learning"
            title="Model and evaluation."
          />

          <div className="sentinel-case-two-column">
            <div className="sentinel-case-copy">
              <p className="sentinel-case-lead">
                Sentinel v2 uses a Random Forest classifier trained for binary
                credit-card transaction classification.
              </p>

              <p>
                The model accepts 30 numerical input features:
                <strong> Time, V1–V28 and Amount.</strong>
                Predictions are generated using a classification threshold of
                0.5.
              </p>

              <p>
                Model evaluation includes ROC-AUC, PR-AUC, precision and recall
                to provide a more useful picture of performance on an imbalanced
                classification task.
              </p>
            </div>

            <div className="sentinel-case-model-facts">
              <div>
                <span className="eyebrow">Algorithm</span>
                <strong>Random Forest</strong>
              </div>
              <div>
                <span className="eyebrow">Estimators</span>
                <strong>118</strong>
              </div>
              <div>
                <span className="eyebrow">Input features</span>
                <strong>30 numerical</strong>
              </div>
              <div>
                <span className="eyebrow">Classification threshold</span>
                <strong>0.5</strong>
              </div>
            </div>
          </div>

          <div className="sentinel-case-metrics">
            <div className="sentinel-case-metrics-heading">
              <span className="eyebrow">Model evaluation</span>
              <span className="eyebrow">Sentinel v2</span>
            </div>

            <div className="sentinel-case-metrics-grid">
              {metrics.map((metric) => (
                <div className="sentinel-case-metric" key={metric.label}>
                  <strong>{metric.value}</strong>
                  <span className="eyebrow">{metric.label}</span>
                  <p>{metric.description}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="sentinel-case-footnote">
            These are recorded evaluation metrics for the Sentinel v2 model.
            They describe model evaluation and do not guarantee equivalent
            performance on live financial transactions.
          </p>
        </section>

        <section className="sentinel-case-section">
          <SectionHeading
            number="06"
            eyebrow="Engineering decisions"
            title="Implementation details."
          />

          <div className="sentinel-case-decisions">
            <article>
              <span className="eyebrow">Decision 01</span>
              <h3>Random Forest classification</h3>
              <p>
                Used a tree-based ensemble model for binary classification of
                transaction records.
              </p>
            </article>

            <article>
              <span className="eyebrow">Decision 02</span>
              <h3>Separate API and interface</h3>
              <p>
                Kept the React frontend separate from the FastAPI backend,
                communicating through versioned HTTP endpoints.
              </p>
            </article>

            <article>
              <span className="eyebrow">Decision 03</span>
              <h3>Temporary result retention</h3>
              <p>
                Used time-limited result storage instead of permanent retention
                for uploaded transaction analysis. Results expire after 30
                minutes.
              </p>
            </article>

            <article>
              <span className="eyebrow">Decision 04</span>
              <h3>Automated delivery checks</h3>
              <p>
                Integrated backend and frontend checks with model checksum
                verification, Docker image validation and container publishing
                in GitHub Actions.
              </p>
            </article>
          </div>
        </section>

        <section className="sentinel-case-section">
          <SectionHeading
            number="07"
            eyebrow="Technology stack"
            title="Tools of the trade."
          />

          <div className="sentinel-case-tech-grid">
            {technologies.map((group) => (
              <div className="sentinel-case-tech-group" key={group.category}>
                <h3>{group.category}</h3>
                <div>
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="sentinel-case-section">
          <SectionHeading
            number="08"
            eyebrow="Delivery and infrastructure"
            title="Testing and deployment."
          />

          <div className="sentinel-case-deployment">
            <div className="sentinel-case-deployment-item">
              <CheckCircle2 size={23} aria-hidden="true" />
              <div>
                <h3>Automated validation</h3>
                <p>
                  GitHub Actions runs backend tests, frontend tests and frontend
                  production builds.
                </p>
              </div>
            </div>

            <div className="sentinel-case-deployment-item">
              <CheckCircle2 size={23} aria-hidden="true" />
              <div>
                <h3>Model integrity verification</h3>
                <p>
                  The CI pipeline retrieves the model artifact from a GitHub
                  Release and verifies its SHA-256 checksum before building the
                  application image.
                </p>
              </div>
            </div>

            <div className="sentinel-case-deployment-item">
              <CheckCircle2 size={23} aria-hidden="true" />
              <div>
                <h3>Containerization</h3>
                <p>
                  Docker images are built and validated as part of the CI
                  pipeline, including container health checks.
                </p>
              </div>
            </div>

            <div className="sentinel-case-deployment-item">
              <CheckCircle2 size={23} aria-hidden="true" />
              <div>
                <h3>Container registry</h3>
                <p>
                  The pipeline publishes the validated container image to GitHub
                  Container Registry.
                </p>
              </div>
            </div>

            <div className="sentinel-case-deployment-item">
              <CheckCircle2 size={23} aria-hidden="true" />
              <div>
                <h3>Live deployment</h3>
                <p>
                  The application is deployed on Render and exposes the frontend
                  and API.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="sentinel-case-section">
          <SectionHeading
            number="09"
            eyebrow="Project reflection"
            title="What this project demonstrates."
          />

          <div className="sentinel-case-reflection">
            <p>
              Sentinel brings together machine learning, API development,
              frontend integration, automated testing and container-based
              deployment in one application.
            </p>
            <p>
              The project also highlights an important distinction in fraud
              detection: a strong ROC-AUC score alone does not explain how well
              a model identifies rare fraudulent transactions. Precision and
              recall are equally important when evaluating the trade-offs.
            </p>
          </div>
        </section>

        <footer className="sentinel-case-footer">
          <span className="eyebrow">End of case file · 001</span>
          <h2>Explore Sentinel.</h2>
          <p>Inspect the source code or open the deployed application.</p>

          <div className="sentinel-case-footer-actions">
            <a
              href="https://github.com/SakshamYadav1000/Sentinel"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={18} aria-hidden="true" />
              GitHub repository
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>

            <a
              href="https://sentinel-v2-z9xz.onrender.com/app"
              target="_blank"
              rel="noreferrer"
            >
              Live application
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>

          <a className="sentinel-case-back" href="/#projects">
            <ArrowLeft size={17} aria-hidden="true" />
            Return to portfolio
          </a>
        </footer>
      </div>
    </article>
  );
}
