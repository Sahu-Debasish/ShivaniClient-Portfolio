import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Mail, Phone, MapPin, Linkedin, ExternalLink, Brain, Database, Cloud,
  Cpu, LineChart, ShieldCheck, Sparkles, GraduationCap, Award, Briefcase,
  Code2, GitBranch, Layers, Zap, ArrowUpRight,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shivani Sharma — Data Scientist | GenAI, RAG & MLOps" },
      { name: "description", content: "Data Scientist with 5+ years building enterprise ML systems in healthcare and finance. Specializing in Generative AI, RAG, clinical NLP, and real-time fraud detection." },
      { property: "og:title", content: "Shivani Sharma — Data Scientist" },
      { property: "og:description", content: "Generative AI · RAG · Clinical NLP · MLOps · Real-time ML systems at enterprise scale." },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" },
    ],
  }),
  component: Portfolio,
});

const skills = [
  { icon: Sparkles, title: "Generative AI & LLMs", items: ["LangChain", "LlamaIndex", "RAG Pipelines", "GPT-4o", "Llama 3", "Mistral", "Claude API", "LoRA / QLoRA Fine-tuning", "RLHF", "Agentic Workflows", "Prompt Engineering"] },
  { icon: Brain, title: "Deep Learning & NLP", items: ["PyTorch", "TensorFlow", "Keras", "BERT", "BioBERT", "ClinicalBERT", "RoBERTa", "Hugging Face", "spaCy", "NER", "LSTM", "Attention"] },
  { icon: LineChart, title: "ML & Predictive Modeling", items: ["Scikit-learn", "XGBoost", "LightGBM", "Random Forest", "A/B Testing", "Causal Inference", "Bayesian", "ARIMA", "Prophet"] },
  { icon: Database, title: "Vector & Semantic Search", items: ["Pinecone", "FAISS", "Weaviate", "Chroma", "Sentence Transformers", "Hybrid Search"] },
  { icon: GitBranch, title: "MLOps & Lifecycle", items: ["MLflow", "Kubeflow", "Weights & Biases", "TFX", "Model Registry", "Drift Detection", "Feature Stores", "Delta Lake", "CI/CD for ML"] },
  { icon: Layers, title: "Data Engineering", items: ["Apache Spark", "PySpark", "Kafka", "Flink", "Airflow", "dbt", "Databricks", "Hadoop", "Great Expectations"] },
  { icon: Cloud, title: "Cloud & Infra", items: ["AWS SageMaker", "S3 · EC2 · Lambda · Glue · EMR", "Azure ML", "Synapse · AKS", "GCP Vertex AI", "BigQuery", "Docker", "Kubernetes", "Terraform", "FastAPI"] },
  { icon: Code2, title: "Languages", items: ["Python", "SQL (Advanced)", "PySpark", "Scala", "R", "JavaScript", "Bash"] },
  { icon: Database, title: "Databases", items: ["Snowflake", "PostgreSQL", "MongoDB", "Redis", "MySQL", "Delta Lake"] },
  { icon: ShieldCheck, title: "Compliance & Responsible AI", items: ["HIPAA", "PCI-DSS", "GDPR", "HL7 / FHIR", "PHI Protection", "RBAC", "SHAP", "LIME", "Data Lineage"] },
];

const experience = [
  {
    company: "UnitedHealth Group",
    role: "Data Scientist",
    location: "New York, USA",
    period: "Sept 2024 – Present",
    accent: "primary",
    bullets: [
      "Architected end-to-end clinical NLP pipeline using BioBERT, ClinicalBERT, and Hugging Face Transformers across 5M+ unstructured EHR notes — improved care workflow accuracy by 35% and cut manual chart review by 50%.",
      "Built a RAG clinical assistant with LangChain + FAISS + GPT-4 over FHIR-structured records; reduced clinical research time by 60% and adopted by 200+ physicians across 3 hospitals.",
      "Deployed patient hospitalization forecasting models (XGBoost) at 88% AUC-ROC, powering proactive outreach for 2M+ high-risk patients and reducing preventable readmissions by 22%.",
      "Implemented LightGBM risk stratification with 80+ engineered clinical features and partnered with informatics teams for medical validation.",
      "Engineered HIPAA-compliant ingestion via HL7/FHIR + Azure Data Lake + PySpark, processing 15TB+/month of clinical data with PHI encryption and RBAC.",
      "Established MLflow + Kubeflow MLOps; reduced deployment cycle from 3 weeks to 4 days. Production serving via Docker + AKS + TF Serving at sub-80ms p99 latency, 99.95% uptime, 500K+ daily requests.",
      "Drove clinician adoption from 40% → 87% by translating model output into SHAP-based explainable risk scores.",
    ],
  },
  {
    company: "HCLTech",
    role: "Data Scientist",
    location: "India",
    period: "July 2019 – Aug 2023",
    accent: "accent",
    bullets: [
      "Designed real-time fraud detection engine on 10M+ daily transactions using XGBoost + Kafka + PySpark on AWS EMR — 94% precision / 91% recall, preventing $2.3M in annual fraud losses.",
      "Built BERT + Sentence-Transformer semantic analyzer to flag adversarial transaction patterns, improving edge-case catch-rate by 28%.",
      "Shipped LightGBM credit risk scoring for 500K+ annual applications with 150+ engineered features — 18% default reduction, 45% less manual underwriting.",
      "Architected distributed training on PySpark + EMR over 50TB+ data; compressed training from 8h → 45min.",
      "PCI-DSS / GDPR-compliant ETL with tokenization, audit logs, lineage — zero violations across 4 audits.",
      "Deployed Delta Lake feature store powering 20+ models; cut feature duplication by 60%.",
      "Ran 15+ controlled A/B experiments driving +4% F1 per release; delivered C-suite Power BI dashboards across 5 business units.",
    ],
  },
];

const projects = [
  { title: "Clinical RAG Assistant", org: "UnitedHealth Group", desc: "LangChain + FAISS + GPT-4 over 5M+ clinical records. 60% faster clinical research, 200+ physician adopters across 3 hospitals.", tags: ["RAG", "LangChain", "GPT-4", "FAISS", "FHIR"] },
  { title: "Real-Time Fraud Detection Engine", org: "HCLTech", desc: "Kafka + XGBoost + AWS SageMaker streaming pipeline. $2.3M annual loss prevention, 94% precision on 10M+ daily transactions, sub-second inference.", tags: ["Kafka", "XGBoost", "SageMaker", "Streaming"] },
  { title: "Patient Readmission Predictor", org: "UnitedHealth Group", desc: "XGBoost on FHIR-structured data. 88% AUC-ROC, deployed on AKS with FastAPI serving 500K+ inferences/day at sub-80ms p99 with full HIPAA compliance.", tags: ["XGBoost", "FastAPI", "AKS", "HIPAA"] },
  { title: "Credit Risk Scoring Platform", org: "HCLTech", desc: "LightGBM + automated feature pipeline across 500K+ annual loan applications. 18% default reduction, 45% less underwriting effort, SHAP-explainable.", tags: ["LightGBM", "SHAP", "PCI-DSS", "Feature Store"] },
];

const stats = [
  { value: "5+", label: "Years in Production ML" },
  { value: "$2.3M", label: "Fraud Loss Prevented / yr" },
  { value: "10M+", label: "Daily Transactions Scored" },
  { value: "200+", label: "Physicians Onboarded" },
];

const certs = [
  "Microsoft Certified: Azure Data Scientist Associate (DP-100)",
  "Deep Learning Specialization — DeepLearning.AI / Andrew Ng",
  "Generative AI with Large Language Models — DeepLearning.AI",
  "IBM Data Science Professional Certificate (10-course)",
  "AWS Certified Machine Learning – Specialty (In Progress)",
];

function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen text-foreground">
      {/* NAV */}
      <header className={`fixed top-0 inset-x-0 z-50 transition-all ${scrolled ? "glass py-3" : "py-5"}`}>
        <nav className="mx-auto max-w-7xl px-6 flex items-center justify-between">
          <a href="#top" className="font-display font-bold text-lg tracking-tight">
            shivani<span className="text-gradient">.</span>
          </a>
          <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#about" className="hover:text-foreground transition">About</a>
            <a href="#skills" className="hover:text-foreground transition">Skills</a>
            <a href="#experience" className="hover:text-foreground transition">Experience</a>
            <a href="#projects" className="hover:text-foreground transition">Projects</a>
            <a href="#contact" className="hover:text-foreground transition">Contact</a>
          </div>
          <a href="mailto:shivanisharmadatascientist@gmail.com"
             className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 transition">
            Get in touch <ArrowUpRight className="h-4 w-4" />
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section id="top" className="relative pt-40 pb-28 px-6 overflow-hidden">
        <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-hero)" }} />
        <div className="mx-auto max-w-7xl">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-mono text-muted-foreground mb-8">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            Available for senior IC & lead Data Scientist roles
          </div>
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tighter">
            Shivani Sharma.
            <br />
            <span className="text-gradient">Data Scientist</span>
            <br />
            <span className="text-muted-foreground">building production AI.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-muted-foreground leading-relaxed">
            5+ years architecting enterprise-scale ML systems across healthcare and financial services.
            Generative AI, RAG, clinical NLP, real-time fraud detection — from research to <span className="text-foreground">99.95% uptime</span> in production.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground hover:glow-ring transition-all">
              View Projects <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href="https://linkedin.com/in/shivanisharma-ds" target="_blank" rel="noreferrer"
               className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-medium hover:bg-surface transition">
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" /> New York, USA
            </div>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="glass rounded-2xl p-6">
                <div className="font-display text-4xl font-bold text-gradient">{s.value}</div>
                <div className="mt-2 text-sm text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="px-6 py-24">
        <div className="mx-auto max-w-7xl grid lg:grid-cols-3 gap-12">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-primary">01 / About</div>
            <h2 className="mt-3 text-4xl font-bold">Translating models into measurable business outcomes.</h2>
          </div>
          <div className="lg:col-span-2 text-lg text-muted-foreground leading-relaxed space-y-5">
            <p>
              I build and ship enterprise ML systems across the full lifecycle —
              from data engineering and feature development to model training, evaluation,
              and production deployment. My specializations are <span className="text-foreground">Generative AI</span>,
              <span className="text-foreground"> RAG architectures</span>, <span className="text-foreground">clinical NLP</span>,
              and <span className="text-foreground">real-time fraud detection</span>.
            </p>
            <p>
              I work fluently with FAANG-scale data volumes — petabyte-scale pipelines, 10M+ daily events —
              across AWS, Azure, and GCP, with deep command of MLOps, model governance,
              and compliance (HIPAA, PCI-DSS, GDPR).
            </p>
            <p>
              Beyond the code, I lead technical initiatives end-to-end, brief the C-suite,
              and mentor engineers and data scientists across product, clinical, and risk teams.
            </p>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="px-6 py-24 bg-surface/30">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-primary">02 / Tech Stack</div>
              <h2 className="mt-3 text-4xl font-bold">The full ML toolbelt.</h2>
            </div>
            <p className="max-w-md text-muted-foreground">
              From transformer fine-tuning to Kubernetes serving — every layer of the modern AI stack.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {skills.map(({ icon: Icon, title, items }) => (
              <div key={title} className="group glass rounded-2xl p-6 hover:border-primary/50 transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <div className="rounded-xl bg-primary/10 p-2.5 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display font-semibold">{title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((i) => (
                    <span key={i} className="rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground">
                      {i}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14">
            <div className="font-mono text-xs uppercase tracking-widest text-primary">03 / Experience</div>
            <h2 className="mt-3 text-4xl font-bold">Where I've shipped.</h2>
          </div>
          <div className="space-y-10">
            {experience.map((e) => (
              <div key={e.company} className="glass rounded-3xl p-8 lg:p-10 relative overflow-hidden">
                <div className="absolute top-0 left-0 h-full w-1 bg-gradient-to-b from-primary to-accent" />
                <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-3">
                      <Briefcase className="h-5 w-5 text-primary" />
                      <h3 className="text-2xl font-bold">{e.company}</h3>
                    </div>
                    <div className="mt-1 text-muted-foreground">{e.role} · {e.location}</div>
                  </div>
                  <div className="font-mono text-sm text-primary">{e.period}</div>
                </div>
                <ul className="space-y-3">
                  {e.bullets.map((b, i) => (
                    <li key={i} className="flex gap-3 text-muted-foreground leading-relaxed">
                      <Zap className="h-4 w-4 mt-1.5 shrink-0 text-primary" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="px-6 py-24 bg-surface/30">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14">
            <div className="font-mono text-xs uppercase tracking-widest text-primary">04 / High-Impact Projects</div>
            <h2 className="mt-3 text-4xl font-bold">Selected work.</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((p) => (
              <div key={p.title} className="group glass rounded-2xl p-8 hover:glow-ring transition-all">
                <div className="flex items-start justify-between mb-4">
                  <Cpu className="h-8 w-8 text-primary" />
                  <ExternalLink className="h-5 w-5 text-muted-foreground group-hover:text-primary transition" />
                </div>
                <div className="font-mono text-xs text-muted-foreground mb-2">{p.org}</div>
                <h3 className="text-2xl font-bold mb-3">{p.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-5">{p.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="rounded-md border border-border bg-background/40 px-2.5 py-1 text-xs font-mono text-primary">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDU + CERTS */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-8">
          <div className="glass rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap className="h-6 w-6 text-primary" />
              <h3 className="text-2xl font-bold">Education</h3>
            </div>
            <div className="space-y-6">
              <div>
                <div className="font-semibold">M.S., Data Analytics & Strategic Business Intelligence</div>
                <div className="text-muted-foreground">Long Island University, School of Business · Brooklyn, NY</div>
                <div className="font-mono text-sm text-primary mt-1">May 2025</div>
                <p className="mt-3 text-sm text-muted-foreground">
                  Big Data Analytics · ML & AI for Business · Risk Analytics · Statistical Modeling · BI Systems · Data Governance
                </p>
              </div>
              <div className="border-t border-border pt-6">
                <div className="font-semibold">B.E., Electronics & Communication Engineering</div>
                <div className="text-muted-foreground">Acropolis Technical Campus · Indore, India</div>
                <div className="font-mono text-sm text-primary mt-1">May 2019</div>
              </div>
            </div>
          </div>
          <div className="glass rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <Award className="h-6 w-6 text-primary" />
              <h3 className="text-2xl font-bold">Certifications</h3>
            </div>
            <ul className="space-y-4">
              {certs.map((c) => (
                <li key={c} className="flex gap-3">
                  <div className="mt-2 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                  <span className="text-muted-foreground">{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-6 py-32">
        <div className="mx-auto max-w-4xl text-center">
          <div className="font-mono text-xs uppercase tracking-widest text-primary">05 / Contact</div>
          <h2 className="mt-4 text-5xl lg:text-6xl font-bold tracking-tighter">
            Let's build the <span className="text-gradient">next system</span>.
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto">
            Open to senior IC, staff, and lead Data Scientist roles in healthcare, finance, and applied GenAI.
          </p>
          <div className="mt-12 grid sm:grid-cols-3 gap-4">
            <a href="mailto:shivanisharmadatascientist@gmail.com"
               className="glass rounded-2xl p-6 hover:border-primary/50 transition group">
              <Mail className="h-6 w-6 text-primary mb-3 mx-auto" />
              <div className="text-xs text-muted-foreground mb-1">Email</div>
              <div className="text-sm font-medium break-all">shivanisharmadatascientist@gmail.com</div>
            </a>
            <a href="tel:+16466559976"
               className="glass rounded-2xl p-6 hover:border-primary/50 transition">
              <Phone className="h-6 w-6 text-primary mb-3 mx-auto" />
              <div className="text-xs text-muted-foreground mb-1">Phone</div>
              <div className="text-sm font-medium">(646) 655-9976</div>
            </a>
            <a href="https://linkedin.com/in/shivanisharma-ds" target="_blank" rel="noreferrer"
               className="glass rounded-2xl p-6 hover:border-primary/50 transition">
              <Linkedin className="h-6 w-6 text-primary mb-3 mx-auto" />
              <div className="text-xs text-muted-foreground mb-1">LinkedIn</div>
              <div className="text-sm font-medium">shivanisharma-ds</div>
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-border px-6 py-8">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
          <div>© {new Date().getFullYear()} Shivani Sharma · Data Scientist</div>
          <div className="font-mono text-xs">Built with React · TanStack Start</div>
        </div>
      </footer>
    </div>
  );
}
