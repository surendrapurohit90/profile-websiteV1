import { useState } from "react";

const tabs = [
  "About Me",
  "Experience",
  "Functional / Domain Skills",
  "Technology Skills",
];

export default function App() {
  const [activeTab, setActiveTab] = useState("About Me");

  return (
    <div className="page-shell">
      <div className="container">
        {/* HEADER / HERO */}
        <section className="hero-card">
          <div className="hero-left">
            <p className="eyebrow">Product Manager • FinTech • Treasury • AI</p>
            <h1>Surendra Purohit</h1>
            <h2>Senior FinTech Product / Change Professional</h2>
            <p className="hero-summary">
              Product, change, and delivery professional with 13+ years of
              experience across treasury, capital markets, derivatives, and
              AI-enabled platforms. Experienced in translating complex business
              requirements into scalable product solutions for front, middle,
              and back-office operations of Investment banks.
            </p>

            <div className="actions">
              <a
                className="btn primary"
                href="resume-surendra.pdf"
                download="Surendra_Purohit_Resume.pdf"
                target="_blank"
                rel="noreferrer"
              >
                View Resume
              </a>
              <a
                className="btn"
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
              <a className="btn" href="mailto:surenpurohit90@yahoo.com">
                Email Me
              </a>
            </div>

            <div className="quick-info">
              <span>📍 Hyderabad, India</span>
              <span>📞 9766946265</span>
              <span>✉️ surendrapurohit90@yahoo.com</span>
            </div>
          </div>

          <div className="hero-right">
            <img className="avatar" src="profile.jpg" alt="Surendra Purohit" />
          </div>
        </section>

        {/* TABS */}
        <div className="tabs-wrap">
          <div className="tabs">
            {tabs.map((tab) => (
              <button
                key={tab}
                className={`tab-btn ${activeTab === tab ? "active" : ""}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* TAB CONTENT */}
        <section className="content-card">
          {activeTab === "About Me" && <AboutTab />}
          {activeTab === "Experience" && <ExperienceTab />}
          {activeTab === "Functional / Domain Skills" && <FunctionalTab />}
          {activeTab === "Technology Skills" && <TechnologyTab />}
        </section>
      </div>
    </div>
  );
}

function AboutTab() {
  return (
    <div className="tab-panel">
      <div className="section-block">
        <h3>Professional Summary</h3>
        <p>
          Dynamic and results-driven product and business professional with deep
          experience in investment banking, treasury, capital markets, and
          derivatives. Strong track record of leading requirement discovery,
          solution design, stakeholder coordination, change delivery, and client
          walkthroughs across enterprise financial platforms.
        </p>
        <p>
          I bring a combination of business understanding, product ownership,
          delivery discipline, and technical fluency across Python, SQL, AI,
          and workflow automation. My work has spanned derivative product
          platforms, treasury systems, risk controls, settlements, trade
          support, reconciliation, and GenAI-enabled solutions.
        </p>
      </div>

      <div className="two-col">
        <div className="info-card">
          <h4>Core Strengths</h4>
          <ul className="clean-list">
            <li>Product Management & Product Lifecycle Ownership</li>
            <li>Change Management & Delivery Execution</li>
            <li>Stakeholder Management & Requirement Gathering</li>
            <li>Treasury, Capital Markets & Derivatives Platforms</li>
            <li>Business Analysis & Solution Design</li>
            <li>AI / GenAI Use Cases in Financial Services</li>
          </ul>
        </div>

        <div className="info-card">
          <h4>Key Highlights</h4>
          <ul className="clean-list">
            <li>13+ years across banking, fintech, operations, and consulting</li>
            <li>Worked with front office, middle office, and back office teams</li>
            <li>Led roadmap items from ideation to delivery</li>
            <li>Built derivative and quantitative prototypes in Python</li>
            <li>Handled client walkthroughs, demos, and requirement sign-offs</li>
            <li>Managed teams and guided junior professionals</li>
          </ul>
        </div>
      </div>

      <div className="section-block">
        <h3>Career Focus</h3>
        <p>
          I am targeting opportunities in Product Management, Business Analysis,
          Change Delivery, and FinTech Consulting roles where I can contribute
          across domain-heavy financial products, platform transformation, and
          AI-led business solutions.
        </p>
      </div>
    </div>
  );
}

function ExperienceTab() {
  return (
    <div className="tab-panel">
      <h3>Professional Experience</h3>

      <div className="experience-list">
        <ExperienceCard
          company="Intellect Design Arena"
          duration="July 2024 – Present"
          role="Lead Product / Business Analyst – Treasury, Capital Markets & GenAI"
          points={[
            "Lead product lifecycle activities from ideation and solutioning to development, walkthrough, deployment, and delivery.",
            "Own roadmap-driven client requirements and coordinate with development and testing teams for execution.",
            "Support presales activities including demos, RFP analysis, and second-level product discussions.",
            "Work extensively on capital markets, derivatives, options pricing, volatility concepts, swap valuation, market risk, VAR, settlements, payments, and compliance.",
            "Collaborate across front office, middle office, and back office stakeholders with end-to-end trade lifecycle understanding.",
            "Guide a team of 4 and provide continuous functional and delivery support.",
            "Build prototypes in Python covering option pricing, Monte Carlo simulation, time series, predictive analytics, and risk models.",
            "Contribute to AI / ML initiatives including RAG, embeddings, LangGraph-style workflows, automation agents, conversation agents, OCR, and speech recognition."
          ]}
        />

        <ExperienceCard
          company="Bank of America"
          duration="May 2016 – July 2024"
          role="Change Manager – FX, Interest Rates & Derivatives"
          points={[
            "Worked within change management and owned derivative product suite initiatives.",
            "Partnered with structured derivatives, trade support, risk management, and documentation teams.",
            "Worked across asset classes including foreign exchange, money market, equity, and credit-related products.",
            "Supported front office, middle office, and back office business users in change implementation.",
            "Drove process improvement, risk control enhancement, automation, and stakeholder management initiatives.",
            "Helped reduce operational risk through controls and workflow improvements.",
            "Led and trained junior team members."
          ]}
        />

        <ExperienceCard
          company="Cognizant Technology Solutions"
          duration="April 2015 – May 2016"
          role="Operations / Listed Derivatives"
          points={[
            "Worked on listed derivatives operations.",
            "Handled T+1 breaks resolution and reconciliations.",
            "Coordinated with front office teams for issue closure.",
            "Worked with clients to resolve margin discrepancies."
          ]}
        />

        <ExperienceCard
          company="eClerx Services"
          duration="January 2013 – April 2015"
          role="Operations – Settlements & Regulatory Reporting"
          points={[
            "Managed settlement of cash flows before value date.",
            "Set up SSI as per process and controls.",
            "Supported regulatory reporting including Dodd-Frank related activities."
          ]}
        />
      </div>
    </div>
  );
}

function FunctionalTab() {
  return (
    <div className="tab-panel">
      <h3>Functional / Domain Skills</h3>

      <div className="skill-grid">
        <SkillCard
          title="Capital Markets & Treasury"
          items={[
            "Capital Markets",
            "Money Market",
            "Treasury Platforms",
            "Trade Lifecycle Understanding",
            "Front / Middle / Back Office Workflows",
          ]}
        />

        <SkillCard
          title="Asset Classes"
          items={[
            "Foreign Exchange",
            "Equity",
            "Fixed Income Securities",
            "Interest Rate Products",
            "Credit Market Exposure",
          ]}
        />

        <SkillCard
          title="Derivatives & Valuation"
          items={[
            "Vanilla Derivatives",
            "Structured Derivatives",
            "Option Pricing",
            "Swap Valuation",
            "Greeks / Volatility Surface / Smile / Skew",
          ]}
        />

        <SkillCard
          title="Risk & Controls"
          items={[
            "Risk Management",
            "Value at Risk (VaR)",
            "Operational Risk Reduction",
            "Control Implementation",
            "Process Improvement",
          ]}
        />

        <SkillCard
          title="Delivery & Product Work"
          items={[
            "Requirement Gathering",
            "Business Analysis",
            "Stakeholder Management",
            "Change Management",
            "Roadmap Delivery",
          ]}
        />

        <SkillCard
          title="Operations & Post-Trade"
          items={[
            "Reconciliation",
            "Documentation",
            "Confirmation",
            "Settlements",
            "Payments",
          ]}
        />
      </div>
    </div>
  );
}

function TechnologyTab() {
  return (
    <div className="tab-panel">
      <h3>Technology Skills</h3>

      <div className="two-col">
        <div className="info-card">
          <h4>Core Tools & Languages</h4>
          <ul className="clean-list">
            <li>Python</li>
            <li>SQL</li>
            <li>VBA</li>
            <li>JIRA</li>
            <li>MS Excel, Word, PowerPoint</li>
          </ul>
        </div>

        <div className="info-card">
          <h4>AI / Data / Automation Exposure</h4>
          <ul className="clean-list">
            <li>Generative AI</li>
            <li>RAG and embeddings</li>
            <li>Automation agents and conversation agents</li>
            <li>OCR and speech recognition</li>
            <li>Predictive analytics and time-series prototypes</li>
          </ul>
        </div>
      </div>

      <div className="section-block">
        <h4>Quant / Analytical Prototyping</h4>
        <p>
          Hands-on experience creating prototype models in Python for option
          pricing, Monte Carlo simulation, Value at Risk, predictive analytics,
          and time-series based analysis.
        </p>
  <p>Apps created by me  👇</p>
<p> 
  <a
    href="https://volatility-surfacev1.streamlit.app/"
    target="_blank"
    rel="noopener noreferrer"
  >
    Volatility Surface Generator
  </a>
{" "} generate volatility surface in 3D format (uses python, blackscholes, newton graphson, 3D plotting)	
</p>
<p> 
  <a
    href="https://callrecording2brd.streamlit.app/"
    target="_blank"
    rel="noopener noreferrer"
  >
    Generate BRD from Call recordings
  </a> 
{" "} Input your call recordings, this app will generate BRD from the recordings (uses AI, ML, speech recognition, Python)
</p>
      </div>

      <div className="section-block">
        <h4>How I Use Technology</h4>
        <p>
          My technology approach is business-first. I use Python, SQL, AI
          tooling, and workflow understanding to accelerate analysis, validate
          product ideas, reduce manual effort, and improve platform usability
          for financial services teams.
        </p>
      </div>
    </div>
  );
}

function ExperienceCard({ company, duration, role, points }) {
  return (
    <div className="experience-card">
      <div className="experience-head">
        <div>
          <h4>{company}</h4>
          <p className="role">{role}</p>
        </div>
        <span className="duration">{duration}</span>
      </div>
      <ul className="clean-list">
        {points.map((point, index) => (
          <li key={index}>{point}</li>
        ))}
      </ul>
    </div>
  );
}

function SkillCard({ title, items }) {
  return (
    <div className="skill-card">
      <h4>{title}</h4>
      <ul className="clean-list">
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}