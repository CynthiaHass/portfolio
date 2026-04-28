import { useState, useEffect, useRef } from "react";

const COLORS = {
  bg: "#050505",
  card: "#0e0e0e",
  accent: "#E91E7B",
  accent2: "#FF6B9D",
  accentGlow: "rgba(233,30,123,0.15)",
  text: "#f5f0eb",
  muted: "#8a8580",
  subtle: "#2a2825",
  gold: "#d4a574",
};

const PILLARS = [
  { label: "Communications", icon: "◈", desc: "360° strategy, content systems, media relations, community building" },
  { label: "Business Development", icon: "◆", desc: "Partnerships, fundraising, stakeholder management, $27M+ raised" },
  { label: "Entering US Markets", icon: "◇", desc: "International expansion, cross-cultural positioning, global campaigns" },
];

const STATS = [
  { num: "$27M+", label: "Raised & Managed" },
  { num: "600K+", label: "Girls Reached (NCWIT)" },
  { num: "7M+", label: "Community Members" },
  { num: "40+", label: "Countries" },
  { num: "15", label: "Years Experience" },
];

const PROJECTS = [
  {
    section: "01",
    title: "Tech, AI & Innovation",
    items: [
      {
        name: "Sightful",
        role: "Head of Communications",
        tags: ["AI/AR", "Startup", "Comms Strategy"],
        points: [
          "Built communications infrastructure from zero for AI/AR startup",
          "Developed messaging, press strategy, and product launch campaigns",
          "Managed cross-functional storytelling across product and engineering teams",
        ],
      },
      {
        name: "Movi",
        role: "Communications & Community Lead",
        tags: ["Professional Community", "Content Strategy", "Events"],
        points: [
          "Manage all content channels: LinkedIn, newsletters, email campaigns, Slack",
          "Produce member spotlights, event series (Mosaic, Salon Dinners, Thursday Buzz)",
          "Built AI-enhanced operations using Claude for member management",
          "Grew community engagement across 400+ professional members",
        ],
      },
    ],
  },
  {
    section: "02",
    title: "Government, Policy & Global Impact",
    items: [
      {
        name: "U.S. Department of State",
        role: "Media Relations — APAC & International Press",
        tags: ["Government", "APAC", "Media Relations"],
        points: [
          "Managed press relations for 1,400+ international journalists from 40+ nations",
          "Oversaw APAC region foreign journalist reporting and media coordination",
          "Executed 40+ high-profile events, securing 20+ feature articles in international press",
          "Led media coordination for GirlsTech initiative (MENA: Afghanistan, Iraq, Lebanon)",
          "Developed strategic communications materials and press briefings with global education ministries",
        ],
      },
      {
        name: "Alexandria Ocasio-Cortez Campaign",
        role: "Communications",
        tags: ["Political Comms", "Grassroots", "Historic Win"],
        points: [
          "Led press coverage across international reporters including French press",
          "Coordinated grassroots events to mobilize voters and volunteers across the district",
          "Developed communications to articulate campaign platform and respond to media inquiries",
        ],
      },
      {
        name: "Care.com",
        role: "Corporate Social Responsibility",
        tags: ["Global Nonprofit", "Partnerships", "Fundraising"],
        points: [
          "Secured partnerships with Rockefeller, Walmart, Etsy, Google, YouTube",
          "Designed 5–10 programs in 6 months across global markets",
          "Turned around Refugee Education program in Germany in 2 months",
          "Led fundraising and donor relations strategy",
        ],
      },
    ],
  },
  {
    section: "03",
    title: "Partnerships, Web3 & Global Reach",
    items: [
      {
        name: "World of Women",
        role: "Director of Foundation & Partnerships",
        tags: ["Web3", "Foundation", "$25M Budget", "Global"],
        points: [
          "Directed $25M budget in community investments and charitable giving",
          "Secured partnerships with Samsung, Ledger (Paris), Bloomberg, Christie's",
          "Built foundation strategy across London and Paris operations",
          "Managed 7M+ community members globally across US, EU, MENA, and APAC",
        ],
      },
      {
        name: "GimmeMo / COO",
        role: "Chief Operating Officer",
        tags: ["UN Partnerships", "Youth Programs", "24+ Countries"],
        points: [
          "Produced youth programs across 24+ countries (education, health, gender equity)",
          "Managed partnerships with UN, Dell, Microsoft, MTV",
          "Created scripts and managed production for 10 talk shows",
          "Coordinated international media campaigns and speaking tours",
        ],
      },
      {
        name: "NCWIT / White House Partnership",
        role: "Program Manager",
        tags: ["White House", "STEM", "600K Girls"],
        points: [
          "Reached 600,000 girls through national STEM initiative",
          "Secured $500K from Intel, $1M+ total funding",
          "Partnership with Dell Ventures for women in technology programs",
        ],
      },
    ],
  },
];

function FadeIn({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

function Tag({ children }) {
  return (
    <span
      style={{
        display: "inline-block",
        padding: "4px 14px",
        borderRadius: "20px",
        fontSize: "11px",
        fontFamily: "'Outfit', sans-serif",
        fontWeight: 500,
        letterSpacing: "0.04em",
        background: COLORS.accentGlow,
        color: COLORS.accent2,
        border: `1px solid rgba(233,30,123,0.2)`,
        marginRight: "8px",
        marginBottom: "6px",
      }}
    >
      {children}
    </span>
  );
}

function ProjectCard({ item, idx }) {
  const [hovered, setHovered] = useState(false);
  return (
    <FadeIn delay={idx * 0.12}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          background: hovered ? "#141210" : COLORS.card,
          border: `1px solid ${hovered ? "rgba(233,30,123,0.3)" : COLORS.subtle}`,
          borderRadius: "16px",
          padding: "32px",
          marginBottom: "20px",
          transition: "all 0.4s ease",
          boxShadow: hovered ? "0 8px 40px rgba(233,30,123,0.08)" : "none",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px", flexWrap: "wrap", gap: "8px" }}>
          <div>
            <h3
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "26px",
                fontWeight: 600,
                color: COLORS.text,
                margin: 0,
                lineHeight: 1.2,
              }}
            >
              {item.name}
            </h3>
            <p
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: "13px",
                fontWeight: 400,
                color: COLORS.accent2,
                marginTop: "4px",
                letterSpacing: "0.02em",
              }}
            >
              {item.role}
            </p>
          </div>
        </div>
        <div style={{ marginBottom: "16px", display: "flex", flexWrap: "wrap" }}>
          {item.tags.map((t, i) => (
            <Tag key={i}>{t}</Tag>
          ))}
        </div>
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {item.points.map((p, i) => (
            <li
              key={i}
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: "14px",
                fontWeight: 300,
                color: COLORS.muted,
                lineHeight: 1.7,
                paddingLeft: "18px",
                position: "relative",
                marginBottom: "4px",
              }}
            >
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  top: "10px",
                  width: "5px",
                  height: "5px",
                  borderRadius: "50%",
                  background: COLORS.accent,
                  opacity: 0.6,
                }}
              />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </FadeIn>
  );
}

export default function Portfolio() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", background: COLORS.bg, color: COLORS.text, minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400;1,600&family=Outfit:wght@200;300;400;500;600;700&display=swap');
        * { margin:0; padding:0; box-sizing:border-box; }
        html { scroll-behavior: smooth; }
        body { background: ${COLORS.bg}; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: ${COLORS.bg}; }
        ::-webkit-scrollbar-thumb { background: ${COLORS.subtle}; border-radius: 3px; }
      `}</style>

      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: "60px 24px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: "600px",
            height: "600px",
            borderRadius: "50%",
            background: `radial-gradient(circle, ${COLORS.accentGlow} 0%, transparent 70%)`,
            transform: `translate(-50%, -50%) scale(${1 + scrollY * 0.0005})`,
            pointerEvents: "none",
          }}
        />

        <FadeIn>
          <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 500, letterSpacing: "0.3em", textTransform: "uppercase", color: COLORS.accent2, marginBottom: "20px" }}>
            Strategic Communications Portfolio
          </p>
        </FadeIn>

        <FadeIn delay={0.15}>
          <h1 style={{ fontSize: "clamp(52px, 10vw, 96px)", fontWeight: 300, lineHeight: 0.95, letterSpacing: "-0.02em", marginBottom: "12px" }}>
            Cynthia
          </h1>
        </FadeIn>

        <FadeIn delay={0.25}>
          <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", fontWeight: 300, color: COLORS.muted, maxWidth: "520px", lineHeight: 1.7, marginTop: "20px", marginBottom: "48px" }}>
            15 years building communications strategy, global partnerships,
            and market presence for organizations from the White House to Web3.
            Oxford MBA. $27M+ raised. APAC Fellow.
          </p>
        </FadeIn>

        <FadeIn delay={0.4}>
          <div style={{ display: "flex", gap: "24px", flexWrap: "wrap", justifyContent: "center", marginBottom: "56px" }}>
            {PILLARS.map((p, i) => (
              <div
                key={i}
                style={{
                  background: COLORS.card,
                  border: `1px solid ${COLORS.subtle}`,
                  borderRadius: "14px",
                  padding: "24px 28px",
                  width: "220px",
                  textAlign: "left",
                  transition: "border-color 0.3s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(233,30,123,0.3)")}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = COLORS.subtle)}
              >
                <span style={{ fontSize: "22px", color: COLORS.accent, display: "block", marginBottom: "10px" }}>{p.icon}</span>
                <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", fontWeight: 600, letterSpacing: "0.02em", marginBottom: "6px" }}>{p.label}</h3>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 300, color: COLORS.muted, lineHeight: 1.5 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.55}>
          <div style={{ display: "flex", gap: "40px", flexWrap: "wrap", justifyContent: "center", padding: "28px 0", borderTop: `1px solid ${COLORS.subtle}`, borderBottom: `1px solid ${COLORS.subtle}` }}>
            {STATS.map((s, i) => (
              <div key={i} style={{ textAlign: "center", minWidth: "100px" }}>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "32px", fontWeight: 700, color: COLORS.accent, lineHeight: 1 }}>{s.num}</div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "11px", fontWeight: 400, color: COLORS.muted, marginTop: "6px", letterSpacing: "0.04em", textTransform: "uppercase" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.7}>
          <div style={{ position: "absolute", bottom: "32px", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", opacity: 0.4 }}>
            <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase" }}>Scroll</span>
            <div style={{ width: "1px", height: "28px", background: `linear-gradient(to bottom, ${COLORS.muted}, transparent)` }} />
          </div>
        </FadeIn>
      </section>

      {PROJECTS.map((section, si) => (
        <section key={si} style={{ padding: "80px 24px", maxWidth: "780px", margin: "0 auto" }}>
          <FadeIn>
            <div style={{ marginBottom: "40px" }}>
              <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 600, letterSpacing: "0.2em", color: COLORS.accent, textTransform: "uppercase" }}>
                Section {section.section}
              </span>
              <h2 style={{ fontSize: "clamp(32px, 5vw, 44px)", fontWeight: 300, marginTop: "8px", lineHeight: 1.1 }}>{section.title}</h2>
              <div style={{ width: "48px", height: "2px", background: COLORS.accent, marginTop: "16px", borderRadius: "1px" }} />
            </div>
          </FadeIn>
          {section.items.map((item, ii) => (
            <ProjectCard key={ii} item={item} idx={ii} />
          ))}
        </section>
      ))}

      <section style={{ padding: "60px 24px 80px", maxWidth: "780px", margin: "0 auto" }}>
        <FadeIn>
          <div style={{ marginBottom: "32px" }}>
            <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", fontWeight: 600, letterSpacing: "0.2em", color: COLORS.accent, textTransform: "uppercase" }}>Background</span>
            <h2 style={{ fontSize: "36px", fontWeight: 300, marginTop: "8px" }}>Education & Credentials</h2>
            <div style={{ width: "48px", height: "2px", background: COLORS.accent, marginTop: "16px" }} />
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px", marginBottom: "40px" }}>
            {[
              { title: "MBA — Saïd Business School", sub: "University of Oxford", detail: "Strategy, Innovation & Global Leadership" },
              { title: "BA International Relations", sub: "Boston University", detail: "Politics, Communications & Global Affairs" },
              { title: "APAC Fellow", sub: "White House Fellowship", detail: "U.S. Congress & White House engagement on APAC policy" },
            ].map((ed, i) => (
              <div key={i} style={{ background: COLORS.card, border: `1px solid ${COLORS.subtle}`, borderRadius: "14px", padding: "24px" }}>
                <h4 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "20px", fontWeight: 600, marginBottom: "4px" }}>{ed.title}</h4>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: COLORS.accent2, marginBottom: "8px" }}>{ed.sub}</p>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: COLORS.muted, lineHeight: 1.5 }}>{ed.detail}</p>
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div style={{ textAlign: "center", padding: "32px 0", borderTop: `1px solid ${COLORS.subtle}` }}>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "11px", fontWeight: 500, letterSpacing: "0.2em", textTransform: "uppercase", color: COLORS.muted, marginBottom: "16px" }}>
              Partnership Portfolio
            </p>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", fontWeight: 300, color: COLORS.muted, lineHeight: 2 }}>
              Samsung · Intel · Google · Dell · Microsoft · Bloomberg · Christie's · MTV · Walmart · Rockefeller · Etsy · YouTube · Ledger · UN
            </p>
          </div>
        </FadeIn>
      </section>

      <footer style={{ textAlign: "center", padding: "40px 24px", borderTop: `1px solid ${COLORS.subtle}` }}>
        <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: COLORS.muted, letterSpacing: "0.08em" }}>
          Cynthia · Strategic Communications · Oxford MBA · APAC Fellow
        </p>
        <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "11px", color: COLORS.subtle, marginTop: "8px" }}>
          Based across US, UK & European markets
        </p>
      </footer>
    </div>
  );
}
