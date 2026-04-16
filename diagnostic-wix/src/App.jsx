import { useState } from "react";

const CALENDLY = "https://calendly.com/lesdefricheurs/votre-demande-wix-les-defricheurs-a-votre-service";

const TOOLS = {
  editor: {
    name: "Wix Editor", subtitle: "L'éditeur classique", emoji: "🏗️", color: "#4ECDC4",
    tagline: "Simple, fiable, éprouvé.",
    description: "L'éditeur drag-and-drop historique de Wix. Idéal pour créer rapidement un site professionnel sans aucune compétence technique. La valeur sûre depuis 2006.",
    forWho: "Freelances · PME · Débutants",
    price: "Dès 16€/mois",
    aiLevel: "Basique (Aria)",
    techLevel: "Débutant",
    strengths: ["800+ templates responsive", "App Market (1000+ apps)", "SEO guidé (Wix SEO Wiz)", "En ligne en moins de 10 min"],
    limits: ["Scalabilité limitée (+100 pages)", "Peu de code custom possible"],
    toolUrl: "https://www.wix.com/",
    toolLabel: "Essayer Wix Editor",
    avis: "Encore très valable pour 80 % des projets simples. On l'utilise pour les clients qui veulent un résultat rapide sans implication technique. Notre conseil : ne pas l'utiliser si votre projet a vocation à grandir — vous paierez la migration plus tard."
  },
  harmony: {
    name: "Wix Harmony", subtitle: "Hybride IA", emoji: "✨", color: "#A8FF3E",
    tagline: "L'IA crée, vous affinez.",
    description: "Le nouvel éditeur hybride lancé en janvier 2026, qui combine prompts en langage naturel et drag-and-drop. Aria génère sections, formulaires et SEO sur commande.",
    forWho: "Business owners · Solopreneurs · Marketeurs",
    price: "Dès 16€/mois",
    aiLevel: "Avancée (Aria v2)",
    techLevel: "Débutant+",
    strengths: ["Site complet en 10 min", "E-com & bookings natifs", "SEO automatisé", "CMS dynamique intégré"],
    limits: ["Pas de code custom / API profonde", "CMS moins puissant que Studio"],
    toolUrl: "https://www.wix.com/harmony",
    toolLabel: "Découvrir Wix Harmony",
    avis: "Notre coup de cœur 2026. Pour les clients autonomes qui veulent un site professionnel sans nous solliciter au quotidien, c'est devenu notre première recommandation par défaut. L'agent Aria est bluffant pour les non-initiés — et les résultats sont vraiment propres."
  },
  studio: {
    name: "Wix Studio", subtitle: "Pro & Agences", emoji: "🎯", color: "#4A6CF7",
    tagline: "Contrôle total, zéro compromis.",
    description: "L'éditeur professionnel pour agences et développeurs. CSS totalement libre, backend Velo (Node.js), collaboration en temps réel, synchronisation GitHub.",
    forWho: "Agences · Développeurs · Équipes pro",
    price: "Dès 27€/mois",
    aiLevel: "Assistée (assets IA)",
    techLevel: "Professionnel",
    strengths: ["CSS/JS sans la moindre limite", "Velo : backend Node.js intégré", "Collaboration équipe temps réel", "GitHub sync"],
    limits: ["Courbe d'apprentissage réelle", "Pas adapté aux débutants"],
    toolUrl: "https://www.wix.com/studio",
    toolLabel: "Découvrir Wix Studio",
    avis: "Notre outil de travail quotidien chez les défricheurs. Si vous avez un projet sérieux et un budget pour être accompagné, c'est ici que tout se passe. Ce n'est pas un outil à mettre entre toutes les mains — mais entre les bonnes, il est redoutable."
  },
  vibe: {
    name: "Wix Vibe", subtitle: "Vibe Coding", emoji: "🔮", color: "#FF6B9D",
    tagline: "Du prompt au code React.",
    description: "Outil expérimental de vibe coding : décrivez votre site en langage naturel, l'IA génère du code React ou Astro headless. Pour les développeurs qui veulent aller vite.",
    forWho: "Développeurs · Équipes tech",
    price: "Inclus Studio (beta)",
    aiLevel: "Générative (code React)",
    techLevel: "Développeur",
    strengths: ["Génération code React auto", "Hébergement headless Wix", "Intégration ChatGPT (2026)"],
    limits: ["Encore instable (bugs publi)", "SEO limité", "Support réduit"],
    toolUrl: "https://dev.wix.com/docs/go-headless/wix-vibe/about-wix-vibe",
    toolLabel: "Explorer Wix Vibe",
    avis: "On surveille de près, mais on ne le met pas encore en production chez un client. Trop de bugs résiduels pour promettre quelque chose de fiable. À réserver aux développeurs curieux qui veulent explorer le headless Wix — ou aux profils qui aiment défricher."
  },
  base44: {
    name: "Base44", subtitle: "Apps Métier", emoji: "⚙️", color: "#FFB347",
    tagline: "Une idée → une app en 5 min.",
    description: "Acquis par Wix en juin 2025. Crée des applications métier complètes via simples prompts : CRM, dashboards, outils internes. 250 000 utilisateurs. Ce n'est pas un éditeur de sites.",
    forWho: "Équipes ops · PME · Automatisation",
    price: "~20€/mois (freemium)",
    aiLevel: "Full-stack (UI + DB + auth)",
    techLevel: "Tous niveaux",
    strengths: ["App complète en < 5 minutes", "Backend auto (auth, DB)", "Connecteurs CRM & paiements", "Surpasse Bolt et Lovable"],
    limits: ["Pas pour sites publics / SEO", "Focus usage interne / outils"],
    toolUrl: "https://www.base44.com/",
    toolLabel: "Essayer Base44",
    avis: "Une vraie surprise dans l'écosystème. Ce n'est pas un site builder — mais pour créer rapidement un outil interne ou un mini-CRM, on n'a pas vu mieux à ce prix en 2026. On commence à le recommander activement à nos clients PME pour leurs besoins opérationnels."
  },
  hopp: {
    name: "Hopp by Wix", subtitle: "Link-in-Bio", emoji: "🔗", color: "#C084FC",
    tagline: "Vos réseaux → votre vitrine.",
    description: "Microsite link-in-bio professionnel pour transformer votre bio Instagram ou TikTok en point de vente. Synchronisation automatique avec votre site Wix et monétisation intégrée.",
    forWho: "Créateurs · Influenceurs · Social-first",
    price: "Gratuit (basique)",
    aiLevel: "Aucune",
    techLevel: "Débutant",
    strengths: ["Setup en 5 minutes chrono", "Sync automatique site Wix", "Monétisation (tips / affiliés)", "100% optimisé mobile"],
    limits: ["Réseaux sociaux uniquement", "Pas un vrai site web complet"],
    toolUrl: "https://www.hopp.to/",
    toolLabel: "Essayer Hopp by Wix",
    avis: "Simple, efficace, gratuit. Si vous avez une audience sur les réseaux et que votre site n'est pas encore prêt, c'est la meilleure façon d'avoir un point de contact professionnel en cinq minutes. On le recommande comme premier pas, jamais comme destination finale."
  }
};

const QUESTIONS = [
  {
    id: "tech", question: "Votre niveau technique ?", sub: "Soyez honnête — ça change tout.",
    options: [
      { label: "Je débute, zéro code", icon: "🌱", scores: { editor: 3, harmony: 3, hopp: 2, base44: 1 } },
      { label: "À l'aise avec le digital, pas dev", icon: "⚡", scores: { harmony: 3, editor: 1, studio: 2, base44: 2 } },
      { label: "Développeur confirmé", icon: "💻", scores: { studio: 4, vibe: 4, base44: 2 } }
    ]
  },
  {
    id: "project", question: "Quel est votre projet ?", sub: "Ce que vous voulez construire.",
    options: [
      { label: "Site vitrine ou portfolio", icon: "🏠", scores: { editor: 3, harmony: 3, studio: 2 } },
      { label: "Boutique e-commerce", icon: "🛍️", scores: { harmony: 3, studio: 3, editor: 2 } },
      { label: "Application ou outil métier", icon: "⚙️", scores: { base44: 5, studio: 2 } },
      { label: "Page bio (réseaux sociaux)", icon: "📱", scores: { hopp: 5, harmony: 1 } }
    ]
  },
  {
    id: "ai", question: "Quelle place pour l'IA ?", sub: "Votre rapport à l'automatisation.",
    options: [
      { label: "Elle génère, je valide", icon: "🤖", scores: { harmony: 4, base44: 2 } },
      { label: "Je pilote, l'IA assiste", icon: "🎮", scores: { studio: 3, harmony: 2, editor: 1 } },
      { label: "Elle code, je modifie", icon: "⌨️", scores: { vibe: 4, studio: 2 } },
      { label: "Sans IA, merci", icon: "✋", scores: { editor: 3, studio: 1, hopp: 1 } }
    ]
  },
  {
    id: "team", question: "Vous travaillez…", sub: "Seul ou en équipe ?",
    options: [
      { label: "Seul, entrepreneur indépendant", icon: "🙋", scores: { harmony: 2, editor: 2, hopp: 1, base44: 1 } },
      { label: "En petite équipe ou PME", icon: "👥", scores: { harmony: 2, studio: 2, base44: 2 } },
      { label: "En agence ou cabinet", icon: "🏢", scores: { studio: 4, vibe: 2 } }
    ]
  },
  {
    id: "budget", question: "Quel budget mensuel ?", sub: "Hors coûts de création initiale.",
    options: [
      { label: "Le moins cher possible (<16€)", icon: "💶", scores: { editor: 3, hopp: 3 } },
      { label: "Entre 20 et 50€ / mois", icon: "💳", scores: { harmony: 3, base44: 2, studio: 1 } },
      { label: "50€+ si le ROI est là", icon: "🚀", scores: { studio: 4, vibe: 2 } }
    ]
  }
];

function getResult(answers) {
  const scores = {};
  Object.keys(TOOLS).forEach(k => (scores[k] = 0));
  answers.forEach(opt => {
    Object.entries(opt.scores).forEach(([tool, pts]) => {
      if (scores[tool] !== undefined) scores[tool] += pts;
    });
  });
  return Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
}


export default function App() {
  const [tab, setTab] = useState("quiz");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);
  const [visible, setVisible] = useState(true);

  const handleAnswer = (option) => {
    setVisible(false);
    setTimeout(() => {
      const next = [...answers, option];
      if (step + 1 >= QUESTIONS.length) {
        setResult(getResult(next));
        setAnswers([]);
        setStep(0);
      } else {
        setAnswers(next);
        setStep(step + 1);
      }
      setVisible(true);
    }, 220);
  };

  const reset = () => { setResult(null); setAnswers([]); setStep(0); setVisible(true); };

  return (
    <div style={{ fontFamily: "'Syne', sans-serif", minHeight: "100vh", background: "#060B14", color: "#E8EDF5" }}>


      <header style={{ padding: "2rem 1.5rem 1.75rem", textAlign: "center", borderBottom: "1px solid rgba(255,255,255,0.055)" }}>
        <div style={{ display: "inline-block", fontSize: "0.68rem", letterSpacing: "0.25em", color: "#A8FF3E", textTransform: "uppercase", marginBottom: "1rem", padding: "0.3rem 0.85rem", border: "1px solid rgba(168,255,62,0.28)", borderRadius: "100px" }}>
          les défricheurs agency
        </div>
        <h1 style={{ fontSize: "clamp(1.6rem, 5vw, 2.8rem)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.025em" }}>
          Quelle solution Wix<br />est faite pour vous ?
        </h1>
        <p style={{ color: "#5C6680", marginTop: "0.75rem", fontSize: "0.88rem", fontFamily: "'DM Sans', sans-serif" }}>
          7 outils Wix en 2026 — trouvez le vôtre en 5 questions
        </p>
      </header>

      <div style={{ display: "flex", justifyContent: "center", gap: "0.5rem", padding: "1.5rem 1rem" }}>
        {[{ id: "quiz", label: "🎯 Diagnostic" }, { id: "comparatif", label: "📊 Comparatif" }].map(t => (
          <button key={t.id} className="tab-pill" onClick={() => setTab(t.id)} style={{
            padding: "0.55rem 1.35rem", borderRadius: "100px",
            border: tab === t.id ? "none" : "1px solid rgba(255,255,255,0.1)",
            background: tab === t.id ? "#A8FF3E" : "transparent",
            color: tab === t.id ? "#060B14" : "#7A8499",
            fontFamily: "'Syne', sans-serif", fontWeight: 700,
            fontSize: "0.8rem", cursor: "pointer", letterSpacing: "0.02em"
          }}>{t.label}</button>
        ))}
      </div>

      <main style={{ maxWidth: "660px", margin: "0 auto", padding: "0 1.5rem 5rem" }}>
        {tab === "quiz" ? (
          result
            ? <ResultView toolKey={result} onReset={reset} onCompare={() => setTab("comparatif")} />
            : <div style={{ opacity: visible ? 1 : 0, transition: "opacity 0.22s ease" }}>
                <QuizView q={QUESTIONS[step]} step={step} total={QUESTIONS.length} onAnswer={handleAnswer} />
              </div>
        ) : (
          <ComparaisonView onQuiz={() => { setTab("quiz"); reset(); }} />
        )}
      </main>

      <footer style={{ textAlign: "center", padding: "1.5rem", borderTop: "1px solid rgba(255,255,255,0.04)", color: "#3A4255", fontSize: "0.75rem", fontFamily: "'DM Sans', sans-serif" }}>
        Outil conçu par <span style={{ color: "#A8FF3E" }}>les défricheurs agency</span> · Partenaire Wix Studio
      </footer>
    </div>
  );
}

function QuizView({ q, step, total, onAnswer }) {
  return (
    <div>
      <div style={{ marginBottom: "2.5rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.55rem", fontSize: "0.75rem", fontFamily: "'DM Sans', sans-serif" }}>
          <span style={{ color: "#3A4255" }}>Question {step + 1} / {total}</span>
          <span style={{ color: "#A8FF3E" }}>{Math.round((step / total) * 100)}%</span>
        </div>
        <div style={{ height: "2px", background: "rgba(255,255,255,0.05)", borderRadius: "100px" }}>
          <div style={{ height: "100%", width: `${(step / total) * 100}%`, background: "linear-gradient(90deg, #A8FF3E, #4ECDC4)", borderRadius: "100px", transition: "width 0.4s ease" }} />
        </div>
      </div>
      <h2 style={{ fontSize: "clamp(1.25rem, 3.5vw, 1.75rem)", fontWeight: 800, marginBottom: "0.4rem", letterSpacing: "-0.015em", lineHeight: 1.2 }}>
        {q.question}
      </h2>
      <p style={{ color: "#5C6680", marginBottom: "1.75rem", fontFamily: "'DM Sans', sans-serif", fontSize: "0.87rem" }}>{q.sub}</p>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
        {q.options.map((opt, i) => (
          <button key={i} className="opt-btn" onClick={() => onAnswer(opt)} style={{
            display: "flex", alignItems: "center", gap: "0.9rem",
            padding: "0.95rem 1.2rem",
            background: "rgba(255,255,255,0.025)",
            border: "1px solid rgba(255,255,255,0.065)",
            borderRadius: "12px", color: "#E8EDF5",
            fontFamily: "'Syne', sans-serif", fontSize: "0.9rem", fontWeight: 600,
            cursor: "pointer", textAlign: "left", width: "100%"
          }}>
            <span style={{ fontSize: "1.3rem", flexShrink: 0 }}>{opt.icon}</span>
            <span style={{ flex: 1 }}>{opt.label}</span>
            <span style={{ color: "#2A3245", fontSize: "0.8rem" }}>→</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function ResultView({ toolKey, onReset, onCompare }) {
  const tool = TOOLS[toolKey];
  return (
    <div>
      <div style={{ textAlign: "center", marginBottom: "2rem" }}>
        <div style={{ display: "inline-block", fontSize: "0.68rem", letterSpacing: "0.2em", textTransform: "uppercase", color: tool.color, marginBottom: "0.85rem", padding: "0.28rem 0.8rem", border: `1px solid ${tool.color}35`, borderRadius: "100px" }}>
          Votre solution idéale
        </div>
        <div style={{ fontSize: "3.2rem", marginBottom: "0.5rem" }}>{tool.emoji}</div>
        <h2 style={{ fontSize: "clamp(1.6rem, 4vw, 2.2rem)", fontWeight: 800, letterSpacing: "-0.02em" }}>{tool.name}</h2>
        <p style={{ color: "#5C6680", fontFamily: "'DM Sans', sans-serif", marginTop: "0.2rem", fontSize: "0.9rem" }}>{tool.subtitle}</p>
      </div>

      <div style={{ border: `1px solid ${tool.color}20`, borderTop: `3px solid ${tool.color}`, borderRadius: "16px", padding: "1.5rem", background: `${tool.color}07`, marginBottom: "1rem" }}>
        <p style={{ color: tool.color, fontWeight: 800, fontSize: "1.05rem", marginBottom: "0.8rem", letterSpacing: "-0.01em" }}>
          "{tool.tagline}"
        </p>
        <p style={{ fontFamily: "'DM Sans', sans-serif", color: "#A0ADBE", lineHeight: 1.65, fontSize: "0.9rem", marginBottom: "1.5rem" }}>
          {tool.description}
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.55rem", marginBottom: "1.5rem" }}>
          {[{ label: "Pour qui", value: tool.forWho }, { label: "Tarif", value: tool.price }, { label: "Niveau requis", value: tool.techLevel }, { label: "IA", value: tool.aiLevel }].map(item => (
            <div key={item.label} style={{ background: "rgba(255,255,255,0.04)", borderRadius: "8px", padding: "0.7rem 0.85rem" }}>
              <div style={{ fontSize: "0.62rem", color: "#3A4255", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "0.28rem", fontFamily: "'DM Sans', sans-serif" }}>{item.label}</div>
              <div style={{ fontSize: "0.8rem", fontFamily: "'DM Sans', sans-serif", fontWeight: 500, color: "#C8D4E8" }}>{item.value}</div>
            </div>
          ))}
        </div>

        <div style={{ marginBottom: "1.25rem" }}>
          <div style={{ fontSize: "0.62rem", color: "#3A4255", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "0.55rem", fontFamily: "'DM Sans', sans-serif" }}>Points forts</div>
          {tool.strengths.map((s, i) => (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.55rem", marginBottom: "0.32rem", fontFamily: "'DM Sans', sans-serif", fontSize: "0.87rem", color: "#C0CAD8" }}>
              <span style={{ color: tool.color, fontWeight: 700, flexShrink: 0, marginTop: "1px" }}>✓</span>{s}
            </div>
          ))}
        </div>

        <div style={{ marginBottom: "1.5rem" }}>
          <div style={{ fontSize: "0.62rem", color: "#3A4255", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "0.55rem", fontFamily: "'DM Sans', sans-serif" }}>À garder en tête</div>
          {tool.limits.map((l, i) => (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.55rem", marginBottom: "0.28rem", fontFamily: "'DM Sans', sans-serif", fontSize: "0.84rem", color: "#5C6680" }}>
              <span style={{ flexShrink: 0, marginTop: "1px" }}>—</span>{l}
            </div>
          ))}
        </div>

        {/* Avis des défricheurs */}
        <div style={{ borderLeft: `2px solid ${tool.color}`, paddingLeft: "0.9rem" }}>
          <div style={{ fontSize: "0.6rem", color: tool.color, textTransform: "uppercase", letterSpacing: "0.18em", marginBottom: "0.4rem", fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>
            L'avis des défricheurs
          </div>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.86rem", color: "#A0ADBE", lineHeight: 1.65, fontStyle: "italic" }}>
            "{tool.avis}"
          </p>
        </div>
      </div>

      {/* CTAs */}
      <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
        <button className="cta-green" style={{ width: "100%", padding: "1rem 1.5rem", background: "#A8FF3E", color: "#060B14", border: "none", borderRadius: "10px", fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "0.92rem", cursor: "pointer" }}
          onClick={() => window.open(CALENDLY, "_blank")}>
          Être accompagné par les défricheurs →
        </button>
        <button className="cta-tool" style={{ width: "100%", padding: "0.9rem 1.5rem", background: `${tool.color}18`, color: tool.color, border: `1px solid ${tool.color}30`, borderRadius: "10px", fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "0.86rem", cursor: "pointer" }}
          onClick={() => window.open(tool.toolUrl, "_blank")}>
          {tool.toolLabel} ↗
        </button>
        <div style={{ display: "flex", gap: "0.6rem" }}>
          <button onClick={onReset} className="ghost-btn" style={{ flex: 1, padding: "0.82rem", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "10px", color: "#7A8499", fontFamily: "'Syne', sans-serif", fontWeight: 600, cursor: "pointer", fontSize: "0.82rem" }}>
            ↺ Recommencer
          </button>
          <button onClick={onCompare} className="ghost-btn" style={{ flex: 1, padding: "0.82rem", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "10px", color: "#7A8499", fontFamily: "'Syne', sans-serif", fontWeight: 600, cursor: "pointer", fontSize: "0.82rem" }}>
            📊 Voir le comparatif
          </button>
        </div>
      </div>
    </div>
  );
}

function ComparaisonView({ onQuiz }) {
  const toolList = Object.entries(TOOLS);
  const [expanded, setExpanded] = useState(null);

  return (
    <div>
      <h2 style={{ fontSize: "1.45rem", fontWeight: 800, marginBottom: "0.4rem", letterSpacing: "-0.015em" }}>Comparatif 2026</h2>
      <p style={{ color: "#5C6680", fontSize: "0.84rem", fontFamily: "'DM Sans', sans-serif", marginBottom: "1.75rem" }}>
        Cliquez sur un outil pour voir notre avis et accéder directement à l'éditeur.
      </p>

      {/* Tableau */}
      <div style={{ overflowX: "auto", marginBottom: "2rem", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.065)" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "500px" }}>
          <thead>
            <tr style={{ background: "rgba(255,255,255,0.025)" }}>
              {["Outil", "Niveau", "IA", "Tarif"].map(h => (
                <th key={h} style={{ padding: "0.72rem 1rem", textAlign: "left", fontSize: "0.65rem", color: "#3A4255", textTransform: "uppercase", letterSpacing: "0.12em", fontFamily: "'DM Sans', sans-serif", fontWeight: 500, borderBottom: "1px solid rgba(255,255,255,0.055)" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {toolList.map(([key, tool]) => (
              <tr key={key} style={{ borderBottom: "1px solid rgba(255,255,255,0.035)" }}>
                <td style={{ padding: "0.9rem 1rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.55rem" }}>
                    <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: tool.color, flexShrink: 0 }} />
                    <div>
                      <div style={{ fontWeight: 700, fontSize: "0.85rem" }}>{tool.name}</div>
                      <div style={{ fontSize: "0.7rem", color: "#3A4255", fontFamily: "'DM Sans', sans-serif" }}>{tool.subtitle}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: "0.9rem 1rem", fontSize: "0.8rem", fontFamily: "'DM Sans', sans-serif", color: "#7A8499" }}>{tool.techLevel}</td>
                <td style={{ padding: "0.9rem 1rem", fontSize: "0.8rem", fontFamily: "'DM Sans', sans-serif", color: "#7A8499" }}>{tool.aiLevel}</td>
                <td style={{ padding: "0.9rem 1rem", fontSize: "0.8rem", fontFamily: "'DM Sans', sans-serif", color: tool.color, fontWeight: 600 }}>{tool.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Accordéon avec avis */}
      <h3 style={{ fontWeight: 800, marginBottom: "1rem", fontSize: "0.95rem", letterSpacing: "-0.01em" }}>Notre avis — outil par outil</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem", marginBottom: "2rem" }}>
        {toolList.map(([key, tool]) => {
          const isOpen = expanded === key;
          return (
            <div key={key} style={{ border: `1px solid ${isOpen ? tool.color + "40" : "rgba(255,255,255,0.065)"}`, borderRadius: "12px", overflow: "hidden", transition: "border-color 0.2s" }}>
              <button className="card-toggle" onClick={() => setExpanded(isOpen ? null : key)} style={{
                width: "100%", display: "flex", alignItems: "center", gap: "0.75rem",
                padding: "1rem 1.15rem",
                background: isOpen ? `${tool.color}0a` : "transparent",
                border: "none", cursor: "pointer", textAlign: "left"
              }}>
                <span style={{ fontSize: "1.2rem", flexShrink: 0 }}>{tool.emoji}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "0.88rem", color: "#E8EDF5" }}>{tool.name}</div>
                  <div style={{ fontSize: "0.7rem", color: tool.color, fontFamily: "'DM Sans', sans-serif", marginTop: "0.1rem" }}>{tool.price}</div>
                </div>
                <span style={{ color: "#3A4255", fontSize: "0.7rem", transition: "transform 0.2s", transform: isOpen ? "rotate(180deg)" : "none", display: "inline-block" }}>▼</span>
              </button>

              {isOpen && (
                <div style={{ padding: "0 1.15rem 1.15rem", borderTop: `1px solid ${tool.color}15` }}>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", color: "#5C6680", lineHeight: 1.65, margin: "0.85rem 0 0.85rem" }}>
                    {tool.description}
                  </p>

                  <div style={{ marginBottom: "1rem" }}>
                    {tool.strengths.map((s, i) => (
                      <div key={i} style={{ display: "flex", gap: "0.5rem", marginBottom: "0.22rem", fontSize: "0.8rem", fontFamily: "'DM Sans', sans-serif", color: "#C0CAD8" }}>
                        <span style={{ color: tool.color, flexShrink: 0 }}>✓</span>{s}
                      </div>
                    ))}
                  </div>

                  {/* Avis */}
                  <div style={{ borderLeft: `2px solid ${tool.color}`, paddingLeft: "0.85rem", marginBottom: "1rem" }}>
                    <div style={{ fontSize: "0.6rem", color: tool.color, textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: "0.35rem", fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>
                      L'avis des défricheurs
                    </div>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", color: "#A0ADBE", lineHeight: 1.65, fontStyle: "italic" }}>
                      "{tool.avis}"
                    </p>
                  </div>

                  {/* Boutons */}
                  <div style={{ display: "flex", gap: "0.55rem" }}>
                    <button className="cta-tool" style={{ flex: 1, padding: "0.7rem", background: `${tool.color}18`, color: tool.color, border: `1px solid ${tool.color}28`, borderRadius: "8px", fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "0.78rem", cursor: "pointer" }}
                      onClick={() => window.open(tool.toolUrl, "_blank")}>
                      {tool.toolLabel} ↗
                    </button>
                    <button className="cta-green" style={{ flex: 1, padding: "0.7rem", background: "#A8FF3E", color: "#060B14", border: "none", borderRadius: "8px", fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "0.78rem", cursor: "pointer" }}
                      onClick={() => window.open(CALENDLY, "_blank")}>
                      Nous contacter →
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
        <button className="cta-green" style={{ width: "100%", padding: "1rem", background: "#A8FF3E", color: "#060B14", border: "none", borderRadius: "10px", fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "0.92rem", cursor: "pointer" }}
          onClick={() => window.open(CALENDLY, "_blank")}>
          Prendre rendez-vous avec les défricheurs →
        </button>
        <button className="ghost-btn" onClick={onQuiz} style={{ width: "100%", padding: "0.88rem", background: "rgba(255,255,255,0.03)", color: "#A8FF3E", border: "1px solid rgba(168,255,62,0.18)", borderRadius: "10px", fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "0.86rem", cursor: "pointer" }}>
          🎯 Faire le diagnostic personnalisé
        </button>
      </div>
    </div>
  );
}
