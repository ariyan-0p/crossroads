import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Home", "About", "Products", "Quality", "Certifications", "Contact"];

const GOLD = "#B8972E";
const NAVY = "#0D1B3E";
const LIGHT_GOLD = "#D4AF5A";
const OFF_WHITE = "#F8F6F0";

// ---------- SHARED STYLES ----------
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');
  * { margin:0; padding:0; box-sizing:border-box; }
  html, body, #root { width:100%; min-height:100vh; overflow-x:hidden; }
  html { scroll-behavior: smooth; }
  body { font-family:'Poppins',sans-serif; background:#fff; color:#1a1a2e; }
  ::-webkit-scrollbar { width:5px; }
  ::-webkit-scrollbar-track { background:#f0f0f0; }
  ::-webkit-scrollbar-thumb { background:${GOLD}; border-radius:3px; }

  @keyframes fadeUp {
    from { opacity:0; transform:translateY(28px); }
    to   { opacity:1; transform:translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity:0; } to { opacity:1; }
  }
  @keyframes shimmer {
    0%   { background-position: -400px 0; }
    100% { background-position: 400px 0; }
  }
  @keyframes pulse {
    0%,100% { box-shadow: 0 0 0 0 rgba(184,151,46,0.4); }
    50%      { box-shadow: 0 0 0 10px rgba(184,151,46,0); }
  }
  @keyframes lineGrow {
    from { width:0; } to { width:60px; }
  }
  .animate-fadeup { animation: fadeUp 0.7s ease forwards; }
  .animate-fadein { animation: fadeIn 0.5s ease forwards; }
  .gold-line::after {
    content:''; display:block; height:3px; background:${GOLD};
    margin-top:12px; border-radius:2px;
    animation: lineGrow 0.8s 0.3s ease forwards; width:0;
  }
  .card-hover {
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }
  .card-hover:hover {
    transform: translateY(-6px);
    box-shadow: 0 16px 48px rgba(13,27,62,0.13);
  }
  .btn-gold {
    display:inline-block;
    background: linear-gradient(135deg, ${GOLD}, ${LIGHT_GOLD});
    color:#fff; font-family:'Poppins',sans-serif;
    font-weight:600; font-size:0.85rem;
    letter-spacing:0.08em; text-transform:uppercase;
    padding:14px 32px; border-radius:2px;
    border:none; cursor:pointer;
    transition: all 0.3s ease;
    text-decoration:none;
  }
  .btn-gold:hover {
    background: linear-gradient(135deg, #9a7c22, ${GOLD});
    box-shadow: 0 8px 24px rgba(184,151,46,0.35);
    transform: translateY(-2px);
  }
  .btn-outline {
    display:inline-block;
    background:transparent;
    color:${GOLD}; font-family:'Poppins',sans-serif;
    font-weight:600; font-size:0.85rem;
    letter-spacing:0.08em; text-transform:uppercase;
    padding:13px 30px; border-radius:2px;
    border:2px solid ${GOLD}; cursor:pointer;
    transition: all 0.3s ease;
    text-decoration:none;
  }
  .btn-outline:hover {
    background:${GOLD}; color:#fff;
  }
  section { padding:80px 0; }
  .container { max-width:1160px; margin:0 auto; padding:0 24px; }
  .section-label {
    font-size:0.72rem; font-weight:600; letter-spacing:0.18em;
    text-transform:uppercase; color:${GOLD}; margin-bottom:10px;
  }
  .section-title {
    font-size:clamp(1.7rem,3vw,2.4rem);
    font-weight:700; color:${NAVY}; line-height:1.25;
  }
  .section-body {
    font-size:0.97rem; color:#555; line-height:1.85;
    max-width:640px;
  }
  .divider {
    width:48px; height:3px;
    background: linear-gradient(90deg,${GOLD},${LIGHT_GOLD});
    margin:16px 0 28px; border-radius:2px;
  }

  /* NAV */
  .nav-link {
    font-size:0.82rem; font-weight:500; letter-spacing:0.04em;
    color:rgba(255,255,255,0.85); text-decoration:none;
    padding:4px 0; position:relative; transition:color 0.2s;
    background:none; border:none; cursor:pointer; font-family:'Poppins',sans-serif;
  }
  .nav-link::after {
    content:''; position:absolute; bottom:-2px; left:0;
    width:0; height:2px; background:${GOLD};
    transition:width 0.3s ease;
  }
  .nav-link:hover { color:#fff; }
  .nav-link:hover::after { width:100%; }
  .nav-link.active { color:${LIGHT_GOLD}; }
  .nav-link.active::after { width:100%; }
  .nav-scrolled { background:rgba(13,27,62,0.97) !important; box-shadow:0 2px 24px rgba(0,0,0,0.18) !important; }

  /* HERO */
  .hero-bg {
    background: linear-gradient(160deg, ${NAVY} 0%, #1a2e6b 55%, #0a1528 100%);
    position:relative; overflow:hidden;
    min-height:100vh; display:flex; align-items:center;
  }
  .hero-pattern {
    position:absolute; inset:0; opacity:0.045;
    background-image: repeating-linear-gradient(
      45deg, ${GOLD} 0, ${GOLD} 1px,
      transparent 0, transparent 50%
    );
    background-size: 28px 28px;
  }
  .hero-glow {
    position:absolute; right:-10%; top:10%;
    width:55vw; height:55vw; max-width:700px; max-height:700px;
    background: radial-gradient(circle, rgba(184,151,46,0.12) 0%, transparent 65%);
    pointer-events:none;
  }

  /* PROCESS STEPS */
  .process-step {
    display:flex; flex-direction:column; align-items:center;
    text-align:center; flex:1; position:relative;
    padding:0 8px;
  }
  .process-step:not(:last-child)::after {
    content:'→';
    position:absolute; right:-12px; top:22px;
    color:${GOLD}; font-size:1.2rem;
  }
  .step-num {
    width:48px; height:48px; border-radius:50%;
    background: linear-gradient(135deg,${GOLD},${LIGHT_GOLD});
    color:#fff; font-weight:700; font-size:1rem;
    display:flex; align-items:center; justify-content:center;
    margin-bottom:10px; flex-shrink:0;
    box-shadow: 0 4px 16px rgba(184,151,46,0.3);
  }
  .step-label { font-size:0.78rem; font-weight:600; color:${NAVY}; }

  /* CERT BADGE */
  .cert-badge {
    border:1.5px solid rgba(184,151,46,0.3);
    border-radius:4px; padding:20px 28px;
    text-align:center; background:#fff;
    transition: all 0.3s ease;
  }
  .cert-badge:hover {
    border-color:${GOLD};
    box-shadow: 0 8px 32px rgba(184,151,46,0.15);
  }

  /* PRODUCT CARD */
  .product-card {
    background:#fff;
    border:1px solid #eee;
    border-radius:6px; overflow:hidden;
    transition:all 0.3s ease;
  }
  .product-card:hover {
    border-color:${GOLD};
    box-shadow:0 12px 40px rgba(13,27,62,0.1);
    transform:translateY(-4px);
  }
  .product-img-bg {
    height:200px;
    background: linear-gradient(135deg, #e8eef8 0%, #d0d8ec 100%);
    display:flex; align-items:center; justify-content:center;
    position:relative; overflow:hidden;
  }

  /* WHATSAPP */
  .wa-float {
    position:fixed; bottom:28px; right:28px;
    width:56px; height:56px; border-radius:50%;
    background:#25D366; color:#fff;
    display:flex; align-items:center; justify-content:center;
    font-size:1.5rem; cursor:pointer; z-index:9999;
    box-shadow:0 4px 20px rgba(37,211,102,0.45);
    animation: pulse 2.5s infinite;
    border:none; text-decoration:none;
  }

  /* CONTACT FORM */
  .form-field {
    width:100%; padding:12px 16px;
    border:1.5px solid #ddd; border-radius:3px;
    font-family:'Poppins',sans-serif; font-size:0.9rem;
    color:#333; background:#fff; outline:none;
    transition:border-color 0.2s;
  }
  .form-field:focus { border-color:${GOLD}; }

  /* FOOTER */
  .footer-link {
    color:rgba(255,255,255,0.55); font-size:0.8rem;
    text-decoration:none; transition:color 0.2s;
    background:none; border:none; cursor:pointer; font-family:'Poppins',sans-serif;
  }
  .footer-link:hover { color:${LIGHT_GOLD}; }

  /* MOBILE */
  @media(max-width:768px){
    section { padding:60px 0; }
    .process-step:not(:last-child)::after { display:none; }
    .hero-bg { min-height:100svh; }
  }
`;

// ---------- ICON SVGs ----------
const Icons = {
  menu: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
  close: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  wa: <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M11.999 2C6.477 2 2 6.477 2 12c0 1.99.584 3.845 1.584 5.407L2 22l4.721-1.564A9.954 9.954 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18.15a8.116 8.116 0 01-4.148-1.134l-.296-.177-3.073 1.018.978-3.005-.192-.307A8.152 8.152 0 013.85 12 8.151 8.151 0 0112 3.85a8.151 8.151 0 018.15 8.15 8.151 8.151 0 01-8.151 8.15z"/></svg>,
  check: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>,
  arrow: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
  linkedin: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>,
};

// ========== COMPONENTS ==========

function Navbar({ activePage, setActivePage }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav style={{
      position:"fixed", top:0, left:0, right:0, zIndex:1000,
      background: scrolled ? `rgba(13,27,62,0.97)` : "transparent",
      boxShadow: scrolled ? "0 2px 24px rgba(0,0,0,0.18)" : "none",
      transition:"all 0.35s ease",
      padding:"0 24px",
    }}>
      <div style={{ maxWidth:1160, margin:"0 auto", display:"flex", alignItems:"center", justifyContent:"space-between", height:70 }}>
        {/* Logo */}
        <div onClick={() => setActivePage("Home")} style={{ cursor:"pointer", display:"flex", flexDirection:"column" }}>
          <span style={{ fontWeight:800, fontSize:"1.1rem", color:"#fff", letterSpacing:"0.04em", lineHeight:1.1 }}>CROSSROADS</span>
          <span style={{ fontWeight:400, fontSize:"0.6rem", color:LIGHT_GOLD, letterSpacing:"0.22em", textTransform:"uppercase" }}>OVERSEAS PVT. LTD.</span>
        </div>
        {/* Desktop Nav */}
        <div style={{ display:"flex", gap:28, alignItems:"center" }} className="desktop-nav">
          {NAV_LINKS.map(link => (
            <button key={link} className={`nav-link${activePage===link?" active":""}`} onClick={() => { setActivePage(link); setMenuOpen(false); }}>
              {link}
            </button>
          ))}
          <button className="btn-gold" style={{ padding:"10px 22px", fontSize:"0.78rem" }} onClick={() => setActivePage("Contact")}>
            Get in Touch
          </button>
        </div>
        {/* Mobile Hamburger */}
        <button onClick={() => setMenuOpen(m => !m)} style={{ background:"none", border:"none", color:"#fff", cursor:"pointer", display:"none" }} className="hamburger">
          {menuOpen ? Icons.close : Icons.menu}
        </button>
      </div>
      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{ background:"rgba(13,27,62,0.98)", padding:"16px 24px 24px", display:"flex", flexDirection:"column", gap:16 }}>
          {NAV_LINKS.map(link => (
            <button key={link} className={`nav-link${activePage===link?" active":""}`} onClick={() => { setActivePage(link); setMenuOpen(false); }}
              style={{ textAlign:"left", fontSize:"0.95rem" }}>
              {link}
            </button>
          ))}
          <button className="btn-gold" style={{ marginTop:8 }} onClick={() => { setActivePage("Contact"); setMenuOpen(false); }}>
            Get in Touch
          </button>
        </div>
      )}
      <style>{`
        @media(max-width:900px){
          .desktop-nav { display:none !important; }
          .hamburger { display:flex !important; }
        }
      `}</style>
    </nav>
  );
}

// ========== HOME PAGE ==========
function HomePage({ setActivePage }) {
  const whyUs = [
    { title:"Structured Sourcing", desc:"We work with verified textile manufacturers across India, ensuring consistent product quality at every order." },
    { title:"Compliance Ready", desc:"MSME, GST & IEC registered — all documentation for international trade handled professionally." },
    { title:"Transparent Process", desc:"Clear communication from sampling through shipment. No hidden steps, no surprises." },
    { title:"Quality Inspection", desc:"Pre-shipment inspection at every stage to meet buyer specifications and international standards." },
    { title:"B2B Focused", desc:"Exclusively serving overseas buyers and domestic suppliers — our process is built around trade." },
    { title:"Expandable Portfolio", desc:"Starting with 100% Cotton Knitted T-Shirts, with structured capacity to expand into allied cotton apparels." },
  ];

  const processSteps = ["Sampling", "Approval", "Production", "Inspection", "Shipment"];

  return (
    <div>
      {/* HERO */}
      <div className="hero-bg">
        <div className="hero-pattern" />
        <div className="hero-glow" />
        <div className="container" style={{ paddingTop:100, paddingBottom:80, position:"relative", zIndex:1 }}>
          <div style={{ maxWidth:680, animation:"fadeUp 0.8s ease forwards" }} className="animate-fadeup">
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:20 }}>
              <div style={{ width:32, height:2, background:GOLD }} />
              <span style={{ fontSize:"0.72rem", letterSpacing:"0.2em", textTransform:"uppercase", color:LIGHT_GOLD, fontWeight:600 }}>
                India's Emerging Merchant Exporter
              </span>
            </div>
            <h1 style={{ fontSize:"clamp(2.2rem,5vw,3.6rem)", fontWeight:800, color:"#fff", lineHeight:1.18, marginBottom:24 }}>
              Quality Cotton Apparel,<br />
              <span style={{ background:`linear-gradient(90deg,${GOLD},${LIGHT_GOLD})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>
                Sourced &amp; Delivered
              </span>
              <br />with Precision.
            </h1>
            <p style={{ fontSize:"1rem", color:"rgba(255,255,255,0.7)", lineHeight:1.8, marginBottom:36, maxWidth:520 }}>
              Crossroads Overseas Pvt. Ltd. is a professionally structured merchant exporter specialising in 100% Cotton Knitted T-Shirts (HS Code: 610910) — connecting India's best manufacturers to global buyers.
            </p>
            <div style={{ display:"flex", gap:16, flexWrap:"wrap" }}>
              <button className="btn-gold" onClick={() => setActivePage("Products")}>Explore Products</button>
              <button className="btn-outline" onClick={() => setActivePage("Contact")}>Contact Us</button>
            </div>
          </div>
        </div>
        {/* Hero bottom decoration */}
        <div style={{ position:"absolute", bottom:0, left:0, right:0, height:3, background:`linear-gradient(90deg,transparent,${GOLD},transparent)` }} />
      </div>

      {/* INTRO STRIP */}
      <div style={{ background:NAVY, padding:"22px 0" }}>
        <div className="container" style={{ display:"flex", gap:32, flexWrap:"wrap", justifyContent:"center", alignItems:"center" }}>
          {["MSME Registered","GST Compliant","IEC Holder","100% Cotton Specialists"].map(t => (
            <div key={t} style={{ display:"flex", alignItems:"center", gap:8 }}>
              <div style={{ width:6, height:6, borderRadius:"50%", background:GOLD }} />
              <span style={{ fontSize:"0.78rem", fontWeight:500, color:"rgba(255,255,255,0.75)", letterSpacing:"0.06em", textTransform:"uppercase" }}>{t}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ABOUT SNIPPET */}
      <section style={{ background:OFF_WHITE }}>
        <div className="container" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:64, alignItems:"center" }}>
          <div>
            <p className="section-label">Who We Are</p>
            <h2 className="section-title gold-line" style={{ marginBottom:12 }}>Merchant Exporters<br />Built for B2B Trade</h2>
            <div className="divider" />
            <p className="section-body" style={{ marginBottom:20 }}>
              Crossroads Overseas Pvt. Ltd. is a registered merchant exporter based in India. As a merchant exporter, we do not manufacture — instead, we source from vetted manufacturers, manage quality at every stage, and ensure seamless delivery to international buyers.
            </p>
            <p className="section-body" style={{ marginBottom:32 }}>
              Our model is built for global trade: compliance-first, documentation-ready, and focused on long-term buyer relationships built on trust and transparency.
            </p>
            <button className="btn-gold" onClick={() => setActivePage("About")}>Learn More About Us</button>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
            {[
              { val:"100%", label:"Cotton Expertise" },
              { val:"HS 610910", label:"Product Classification" },
              { val:"IEC", label:"Import Export Code" },
              { val:"MSME", label:"Registered Entity" },
            ].map(item => (
              <div key={item.val} style={{ background:"#fff", border:`1px solid rgba(184,151,46,0.2)`, borderRadius:6, padding:"28px 20px", textAlign:"center" }} className="card-hover">
                <div style={{ fontSize:"1.7rem", fontWeight:800, color:NAVY, marginBottom:6 }}>{item.val}</div>
                <div style={{ fontSize:"0.75rem", color:"#888", letterSpacing:"0.08em", textTransform:"uppercase" }}>{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCT FOCUS */}
      <section>
        <div className="container" style={{ textAlign:"center", marginBottom:56 }}>
          <p className="section-label">Our Product</p>
          <h2 className="section-title" style={{ marginBottom:8 }}>Precision-Sourced Cotton Apparels</h2>
          <div className="divider" style={{ margin:"16px auto 0" }} />
        </div>
        <div className="container" style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:24 }}>
          <div className="product-card">
            <div className="product-img-bg">
              <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                <path d="M15 20 L25 12 L40 18 L55 12 L65 20 L60 32 L55 28 L55 65 L25 65 L25 28 L20 32 Z" fill={NAVY} opacity="0.15"/>
                <path d="M15 20 L25 12 L40 18 L55 12 L65 20 L60 32 L55 28 L55 65 L25 65 L25 28 L20 32 Z" stroke={NAVY} strokeWidth="2" fill="none"/>
                <text x="28" y="50" fontSize="9" fill={GOLD} fontWeight="600">COTTON</text>
              </svg>
              <div style={{ position:"absolute", top:12, right:12, background:GOLD, color:"#fff", fontSize:"0.65rem", fontWeight:700, padding:"4px 10px", borderRadius:2, letterSpacing:"0.08em" }}>
                PRIMARY
              </div>
            </div>
            <div style={{ padding:24 }}>
              <h3 style={{ fontSize:"1.05rem", fontWeight:700, color:NAVY, marginBottom:8 }}>100% Cotton Knitted T-Shirts</h3>
              <p style={{ fontSize:"0.85rem", color:"#666", lineHeight:1.7, marginBottom:16 }}>HS Code 610910 — Available in standard and custom GSM specifications. Sizes S to XXL. MOQ applicable.</p>
              <button className="btn-gold" style={{ fontSize:"0.78rem", padding:"10px 20px" }} onClick={() => setActivePage("Products")}>View Details</button>
            </div>
          </div>
          <div className="product-card">
            <div className="product-img-bg" style={{ background:"linear-gradient(135deg,#e8f0e8,#d0e0d0)" }}>
              <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                <rect x="22" y="18" width="36" height="44" rx="4" fill="#2d5a27" opacity="0.15"/>
                <rect x="22" y="18" width="36" height="44" rx="4" stroke="#2d5a27" strokeWidth="2" fill="none"/>
                <text x="26" y="44" fontSize="8" fill={GOLD} fontWeight="600">APPAREL</text>
              </svg>
              <div style={{ position:"absolute", top:12, right:12, background:"#555", color:"#fff", fontSize:"0.65rem", fontWeight:700, padding:"4px 10px", borderRadius:2, letterSpacing:"0.08em" }}>
                SECONDARY
              </div>
            </div>
            <div style={{ padding:24 }}>
              <h3 style={{ fontSize:"1.05rem", fontWeight:700, color:NAVY, marginBottom:8 }}>Cotton Apparels</h3>
              <p style={{ fontSize:"0.85rem", color:"#666", lineHeight:1.7, marginBottom:16 }}>Expanding cotton apparel range for B2B buyers — aligned with our core sourcing capabilities and quality standards.</p>
              <button className="btn-outline" style={{ fontSize:"0.78rem", padding:"10px 20px" }} onClick={() => setActivePage("Products")}>Explore Range</button>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section style={{ background:NAVY }}>
        <div className="container">
          <div style={{ textAlign:"center", marginBottom:52 }}>
            <p style={{ fontSize:"0.72rem", letterSpacing:"0.18em", textTransform:"uppercase", color:LIGHT_GOLD, fontWeight:600, marginBottom:10 }}>Our Process</p>
            <h2 style={{ fontSize:"clamp(1.6rem,3vw,2.2rem)", fontWeight:700, color:"#fff", marginBottom:12 }}>From Sample to Shipment</h2>
            <div className="divider" style={{ margin:"0 auto" }} />
          </div>
          <div style={{ display:"flex", justifyContent:"center", gap:0, flexWrap:"wrap", rowGap:32 }}>
            {processSteps.map((step, i) => (
              <div className="process-step" key={step}>
                <div className="step-num">{String(i+1).padStart(2,"0")}</div>
                <div className="step-label" style={{ color:"#fff" }}>{step}</div>
              </div>
            ))}
          </div>
          <div style={{ textAlign:"center", marginTop:40 }}>
            <button className="btn-gold" onClick={() => setActivePage("Quality")}>Our Quality Process</button>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section style={{ background:OFF_WHITE }}>
        <div className="container">
          <div style={{ marginBottom:48 }}>
            <p className="section-label">Why Choose Us</p>
            <h2 className="section-title">Structured for Reliable<br />International Trade</h2>
            <div className="divider" />
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:24 }}>
            {whyUs.map(item => (
              <div key={item.title} style={{ background:"#fff", padding:28, borderRadius:6, borderLeft:`3px solid ${GOLD}` }} className="card-hover">
                <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:12 }}>
                  {Icons.check}
                  <h3 style={{ fontSize:"0.95rem", fontWeight:700, color:NAVY }}>{item.title}</h3>
                </div>
                <p style={{ fontSize:"0.85rem", color:"#666", lineHeight:1.7 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS PREVIEW */}
      <section>
        <div className="container" style={{ textAlign:"center" }}>
          <p className="section-label">Registrations &amp; Compliance</p>
          <h2 className="section-title" style={{ marginBottom:8 }}>Verified. Registered. Compliant.</h2>
          <div className="divider" style={{ margin:"16px auto 40px" }} />
          <div style={{ display:"flex", gap:20, justifyContent:"center", flexWrap:"wrap" }}>
            {["MSME","GST","IEC","AEPC*"].map(cert => (
              <div key={cert} className="cert-badge" style={{ minWidth:140 }}>
                <div style={{ width:48, height:48, background:`linear-gradient(135deg,${NAVY},#1a3080)`, borderRadius:6, margin:"0 auto 12px", display:"flex", alignItems:"center", justifyContent:"center", color:LIGHT_GOLD, fontWeight:800, fontSize:"0.7rem", letterSpacing:"0.1em" }}>
                  {cert.replace("*","")}
                </div>
                <div style={{ fontSize:"0.82rem", fontWeight:600, color:NAVY }}>{cert}</div>
                <div style={{ fontSize:"0.7rem", color:"#999", marginTop:4 }}>{cert==="AEPC*"?"Pending":"Registered"}</div>
              </div>
            ))}
          </div>
          <p style={{ fontSize:"0.75rem", color:"#aaa", marginTop:20 }}>*AEPC registration to be updated upon receipt</p>
          <div style={{ marginTop:32 }}>
            <button className="btn-gold" onClick={() => setActivePage("Certifications")}>View All Certifications</button>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section style={{ background:`linear-gradient(135deg,${NAVY},#1a3080)`, padding:"60px 0" }}>
        <div className="container" style={{ textAlign:"center" }}>
          <h2 style={{ fontSize:"clamp(1.5rem,3vw,2.2rem)", fontWeight:700, color:"#fff", marginBottom:16 }}>
            Ready to Discuss Your Requirements?
          </h2>
          <p style={{ color:"rgba(255,255,255,0.65)", fontSize:"0.97rem", marginBottom:36 }}>
            Our team is available to address sourcing, sampling, and export inquiries.
          </p>
          <button className="btn-gold" onClick={() => setActivePage("Contact")}>Send an Inquiry</button>
        </div>
      </section>
    </div>
  );
}

// ========== ABOUT PAGE ==========
function AboutPage() {
  return (
    <div style={{ paddingTop:70 }}>
      <div style={{ background:NAVY, padding:"70px 0 60px" }}>
        <div className="container">
          <p style={{ fontSize:"0.72rem", letterSpacing:"0.18em", textTransform:"uppercase", color:LIGHT_GOLD, fontWeight:600, marginBottom:12 }}>About Us</p>
          <h1 style={{ fontSize:"clamp(2rem,4vw,3rem)", fontWeight:800, color:"#fff", lineHeight:1.2 }}>About Crossroads<br />Overseas Pvt. Ltd.</h1>
        </div>
      </div>

      <section style={{ background:OFF_WHITE }}>
        <div className="container">
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:64, alignItems:"start" }}>
            <div>
              <p className="section-label">Our Identity</p>
              <h2 className="section-title gold-line">A Merchant Exporter,<br />Not a Manufacturer</h2>
              <div className="divider" />
              <p className="section-body" style={{ marginBottom:18 }}>
                Crossroads Overseas Pvt. Ltd. is a merchant exporter — a professionally structured trade entity that sources goods from verified manufacturers and facilitates their export to international markets.
              </p>
              <p className="section-body" style={{ marginBottom:18 }}>
                As a merchant exporter, we occupy a distinct and critical role in global supply chains. We do not operate production facilities. Instead, our value lies in structured sourcing, compliance management, and end-to-end export coordination.
              </p>
              <p className="section-body">
                This model ensures our buyers receive goods that meet their specifications, backed by a professional intermediary who manages quality, documentation, and delivery with accountability.
              </p>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
              {[
                { title:"Structured Sourcing", body:"We partner with vetted textile manufacturers across India's established cotton production hubs, ensuring consistent supply quality and competitive pricing." },
                { title:"Compliance & Documentation", body:"Our registrations — MSME, GST, and IEC — ensure all export documentation is prepared accurately and in full compliance with Indian trade regulations." },
                { title:"Buyer-Centric Approach", body:"Every interaction is structured around buyer requirements. From sample approval to final delivery, we keep buyers informed at every stage." },
                { title:"Supplier Confidentiality", body:"Our supplier relationships are built on trust. We maintain strict confidentiality regarding our manufacturing partners as a standard business practice." },
              ].map(item => (
                <div key={item.title} style={{ background:"#fff", padding:24, borderRadius:6, border:`1px solid #eee` }} className="card-hover">
                  <div style={{ display:"flex", gap:10, alignItems:"flex-start" }}>
                    {Icons.check}
                    <div>
                      <h3 style={{ fontSize:"0.92rem", fontWeight:700, color:NAVY, marginBottom:6 }}>{item.title}</h3>
                      <p style={{ fontSize:"0.83rem", color:"#666", lineHeight:1.7 }}>{item.body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <p className="section-label" style={{ textAlign:"center" }}>Our Registrations</p>
          <h2 className="section-title" style={{ textAlign:"center", marginBottom:8 }}>Legally Registered &amp; Trade-Ready</h2>
          <div className="divider" style={{ margin:"16px auto 40px" }} />
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))", gap:24 }}>
            {[
              { code:"MSME", name:"Micro, Small & Medium Enterprises", desc:"Registered under the Government of India's MSME framework, enabling access to trade facilitation benefits." },
              { code:"GST", name:"Goods & Services Tax", desc:"Fully GST compliant with valid GSTIN, ensuring smooth domestic procurement and transparent invoicing." },
              { code:"IEC", name:"Import Export Code", desc:"IEC issued by DGFT, a mandatory requirement for all Indian exporters transacting in international trade." },
            ].map(c => (
              <div key={c.code} style={{ border:`1.5px solid rgba(184,151,46,0.25)`, borderRadius:6, padding:28, textAlign:"center" }} className="card-hover">
                <div style={{ width:56, height:56, background:`linear-gradient(135deg,${NAVY},#1a3080)`, borderRadius:8, margin:"0 auto 16px", display:"flex", alignItems:"center", justifyContent:"center", color:LIGHT_GOLD, fontWeight:800, fontSize:"0.75rem", letterSpacing:"0.08em" }}>{c.code}</div>
                <h3 style={{ fontSize:"0.88rem", fontWeight:700, color:NAVY, marginBottom:8 }}>{c.name}</h3>
                <p style={{ fontSize:"0.8rem", color:"#777", lineHeight:1.7 }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ========== PRODUCTS PAGE ==========
function ProductsPage({ setActivePage }) {
  const [expanded, setExpanded] = useState(null);

  const products = [
    {
      id:1,
      name:"100% Cotton Knitted T-Shirts",
      hs:"610910",
      badge:"PRIMARY PRODUCT",
      badgeColor:GOLD,
      details:[
        { label:"Fabric", value:"100% Combed / Carded Cotton" },
        { label:"GSM Range", value:"160 GSM – 240 GSM (Custom on request)" },
        { label:"Sizes", value:"S / M / L / XL / XXL (US/EU sizing available)" },
        { label:"Colours", value:"As per buyer specification (Pantone matching)" },
        { label:"MOQ", value:"To be discussed based on order specification" },
        { label:"Packaging", value:"Individual polybag; carton specifications as per buyer" },
        { label:"Labelling", value:"Custom woven/printed labels as per requirement" },
        { label:"Sampling", value:"Pre-production sampling mandatory before bulk order" },
      ],
      desc:"Our primary export product — 100% Cotton Knitted T-Shirts sourced from verified Indian manufacturers. Available in a range of weights and specifications to meet diverse buyer requirements across retail, wholesale, and private label markets."
    },
    {
      id:2,
      name:"Cotton Apparels",
      hs:"TBD",
      badge:"EXPANDING RANGE",
      badgeColor:"#777",
      details:[
        { label:"Category", value:"Cotton Woven & Knitted Garments" },
        { label:"Fabric", value:"100% Cotton & Cotton Blends" },
        { label:"Range", value:"Expanding — details available upon inquiry" },
        { label:"MOQ", value:"To be discussed" },
      ],
      desc:"An expanding range of cotton garments aligned with our core cotton sourcing capabilities. Buyers interested in cotton apparel beyond T-Shirts are invited to submit specific inquiries."
    },
  ];

  return (
    <div style={{ paddingTop:70 }}>
      <div style={{ background:NAVY, padding:"70px 0 60px" }}>
        <div className="container">
          <p style={{ fontSize:"0.72rem", letterSpacing:"0.18em", textTransform:"uppercase", color:LIGHT_GOLD, fontWeight:600, marginBottom:12 }}>Product Portfolio</p>
          <h1 style={{ fontSize:"clamp(2rem,4vw,3rem)", fontWeight:800, color:"#fff" }}>Our Products</h1>
        </div>
      </div>

      <section>
        <div className="container">
          <div style={{ display:"flex", flexDirection:"column", gap:32 }}>
            {products.map(p => (
              <div key={p.id} style={{ border:`1.5px solid ${expanded===p.id ? GOLD : "#e8e8e8"}`, borderRadius:8, overflow:"hidden", transition:"border-color 0.3s" }}>
                <div style={{ display:"grid", gridTemplateColumns:"auto 1fr auto", gap:24, padding:28, alignItems:"center", cursor:"pointer", background: expanded===p.id ? "#fffdf5" : "#fff" }}
                  onClick={() => setExpanded(expanded===p.id ? null : p.id)}>
                  <div style={{ width:64, height:64, background:`linear-gradient(135deg,${NAVY},#1a3080)`, borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center" }}>
                    <svg width="30" height="30" viewBox="0 0 80 80" fill="none">
                      <path d="M15 20 L25 12 L40 18 L55 12 L65 20 L60 32 L55 28 L55 65 L25 65 L25 28 L20 32 Z" stroke={LIGHT_GOLD} strokeWidth="3" fill="none"/>
                    </svg>
                  </div>
                  <div>
                    <div style={{ display:"flex", gap:8, alignItems:"center", marginBottom:6, flexWrap:"wrap" }}>
                      <h2 style={{ fontSize:"1.1rem", fontWeight:700, color:NAVY }}>{p.name}</h2>
                      <span style={{ background:p.badgeColor, color:"#fff", fontSize:"0.62rem", fontWeight:700, padding:"3px 10px", borderRadius:2, letterSpacing:"0.06em" }}>{p.badge}</span>
                    </div>
                    {p.hs !== "TBD" && <div style={{ fontSize:"0.78rem", color:"#888" }}>HS Code: <strong style={{ color:NAVY }}>{p.hs}</strong></div>}
                    <p style={{ fontSize:"0.85rem", color:"#666", lineHeight:1.6, marginTop:8 }}>{p.desc}</p>
                  </div>
                  <div style={{ color:GOLD, fontSize:"1.4rem", transform: expanded===p.id ? "rotate(90deg)" : "none", transition:"transform 0.3s" }}>›</div>
                </div>
                {expanded===p.id && (
                  <div style={{ borderTop:`1px solid #eee`, padding:28, background:"#fafafa" }}>
                    <h3 style={{ fontSize:"0.85rem", fontWeight:700, color:NAVY, marginBottom:16, textTransform:"uppercase", letterSpacing:"0.06em" }}>Product Specifications</h3>
                    <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))", gap:12 }}>
                      {p.details.map(d => (
                        <div key={d.label} style={{ background:"#fff", border:`1px solid #eee`, borderRadius:4, padding:"12px 16px" }}>
                          <div style={{ fontSize:"0.7rem", color:"#aaa", textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:4 }}>{d.label}</div>
                          <div style={{ fontSize:"0.88rem", fontWeight:600, color:NAVY }}>{d.value}</div>
                        </div>
                      ))}
                    </div>
                    <div style={{ marginTop:24 }}>
                      <button className="btn-gold" onClick={() => setActivePage("Contact")}>Request a Sample / Quote</button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background:NAVY, padding:"60px 0" }}>
        <div className="container" style={{ textAlign:"center" }}>
          <h2 style={{ color:"#fff", fontSize:"clamp(1.4rem,2.5vw,2rem)", fontWeight:700, marginBottom:16 }}>Have a Custom Requirement?</h2>
          <p style={{ color:"rgba(255,255,255,0.6)", marginBottom:32, maxWidth:500, margin:"0 auto 32px" }}>Share your specifications — GSM, quantity, packaging, delivery timeline — and we will respond with availability and pricing.</p>
          <button className="btn-gold" onClick={() => setActivePage("Contact")}>Send Your Specifications</button>
        </div>
      </section>
    </div>
  );
}

// ========== QUALITY PAGE ==========
function QualityPage() {
  const stages = [
    { num:"01", title:"Sampling Stage", body:"Before any bulk production begins, a pre-production sample is developed as per buyer specifications. This sample is presented for buyer approval — no production proceeds without confirmed sign-off." },
    { num:"02", title:"Pre-Production Review", body:"Upon sample approval, all production parameters — fabric, colour, construction, measurements — are locked and documented. Our manufacturer is briefed against this specification sheet." },
    { num:"03", title:"In-Line Inspection", body:"Quality checks are conducted during the production run to identify any deviation from agreed specifications at an early stage, minimising corrective effort." },
    { num:"04", title:"Pre-Shipment Inspection", body:"A final pre-shipment inspection is conducted on the finished goods batch before packing. This includes visual checks, measurement verification, and packaging confirmation." },
    { num:"05", title:"Documentation Review", body:"All export documentation — invoice, packing list, bill of lading, certificate of origin — is reviewed for accuracy before shipment release." },
  ];

  return (
    <div style={{ paddingTop:70 }}>
      <div style={{ background:NAVY, padding:"70px 0 60px" }}>
        <div className="container">
          <p style={{ fontSize:"0.72rem", letterSpacing:"0.18em", textTransform:"uppercase", color:LIGHT_GOLD, fontWeight:600, marginBottom:12 }}>Quality &amp; Compliance</p>
          <h1 style={{ fontSize:"clamp(2rem,4vw,3rem)", fontWeight:800, color:"#fff" }}>Our Quality Process</h1>
        </div>
      </div>

      <section style={{ background:OFF_WHITE }}>
        <div className="container">
          <div style={{ maxWidth:680, marginBottom:56 }}>
            <p className="section-label">Process Overview</p>
            <h2 className="section-title gold-line">Five Stages of Quality Control</h2>
            <div className="divider" />
            <p className="section-body">
              As a merchant exporter, our quality responsibility spans the entire journey from raw material sourcing to shipment. Every stage is documented, traceable, and conducted against buyer-approved specifications.
            </p>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:0 }}>
            {stages.map((s, i) => (
              <div key={s.num} style={{ display:"grid", gridTemplateColumns:"80px 1fr", gap:24, paddingBottom:36, position:"relative" }}>
                {i < stages.length-1 && <div style={{ position:"absolute", left:38, top:56, bottom:0, width:2, background:`linear-gradient(${GOLD},rgba(184,151,46,0.1))` }} />}
                <div style={{ width:56, height:56, background:`linear-gradient(135deg,${NAVY},#1a3080)`, borderRadius:50, display:"flex", alignItems:"center", justifyContent:"center", color:LIGHT_GOLD, fontWeight:700, fontSize:"0.85rem", flexShrink:0, zIndex:1 }}>{s.num}</div>
                <div style={{ background:"#fff", padding:24, borderRadius:6, border:"1px solid #eee" }} className="card-hover">
                  <h3 style={{ fontSize:"1rem", fontWeight:700, color:NAVY, marginBottom:10 }}>{s.title}</h3>
                  <p style={{ fontSize:"0.88rem", color:"#666", lineHeight:1.75 }}>{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:48 }}>
            <div>
              <p className="section-label">Documentation</p>
              <h2 className="section-title gold-line" style={{ marginBottom:12 }}>Export Documentation Management</h2>
              <div className="divider" />
              {["Commercial Invoice","Packing List","Bill of Lading / Airway Bill","Certificate of Origin","GST Invoice","Shipping Bill (Customs)","Letter of Credit Compliance (if applicable)"].map(doc => (
                <div key={doc} style={{ display:"flex", gap:10, alignItems:"center", padding:"10px 0", borderBottom:"1px solid #f0f0f0" }}>
                  {Icons.check}
                  <span style={{ fontSize:"0.88rem", color:"#555" }}>{doc}</span>
                </div>
              ))}
            </div>
            <div>
              <p className="section-label">Important Notice</p>
              <h2 className="section-title gold-line" style={{ marginBottom:12 }}>Certification Disclaimer</h2>
              <div className="divider" />
              <div style={{ background:"#fffdf0", border:`1.5px solid rgba(184,151,46,0.3)`, borderRadius:6, padding:24 }}>
                <p style={{ fontSize:"0.88rem", color:"#555", lineHeight:1.8 }}>
                  Crossroads Overseas Pvt. Ltd. holds MSME, GST, and IEC registrations as issued by the relevant Government of India authorities. These registrations reflect our compliance status as a registered trade entity.
                </p>
                <p style={{ fontSize:"0.88rem", color:"#555", lineHeight:1.8, marginTop:12 }}>
                  We do not claim third-party quality certifications (such as ISO, OEKO-TEX, or similar) unless explicitly obtained and disclosed. Our quality processes reflect best practices for export compliance and buyer protection.
                </p>
                <p style={{ fontSize:"0.88rem", color:"#555", lineHeight:1.8, marginTop:12 }}>
                  All product specifications, quality standards, and documentation are subject to individual buyer agreement. Nothing on this website constitutes a warranty beyond what is expressly agreed in writing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ========== CERTIFICATIONS PAGE ==========
function CertificationsPage() {
  const certs = [
    { code:"MSME", full:"Micro, Small & Medium Enterprises", status:"Active", color:NAVY, desc:"Issued by the Ministry of MSME, Government of India. This registration confirms our status as a registered micro/small enterprise and enables access to trade and export facilitation schemes." },
    { code:"GST", full:"Goods & Services Tax", status:"Active", color:"#1a6b4a", desc:"Valid GSTIN registration under the Goods and Services Tax framework of India. Required for all commercial trade transactions and ensures clean, compliant invoicing for buyers and suppliers." },
    { code:"IEC", full:"Import Export Code", status:"Active", color:"#6b1a1a", desc:"Import Export Code issued by the Directorate General of Foreign Trade (DGFT), Government of India. A mandatory requirement for all exporters and importers operating in India." },
    { code:"AEPC", full:"Apparel Export Promotion Council", status:"Pending", color:"#888", desc:"AEPC membership application is in progress. This page will be updated upon receipt of registration. AEPC membership supports apparel exporters through market development and compliance facilitation." },
  ];

  return (
    <div style={{ paddingTop:70 }}>
      <div style={{ background:NAVY, padding:"70px 0 60px" }}>
        <div className="container">
          <p style={{ fontSize:"0.72rem", letterSpacing:"0.18em", textTransform:"uppercase", color:LIGHT_GOLD, fontWeight:600, marginBottom:12 }}>Registrations</p>
          <h1 style={{ fontSize:"clamp(2rem,4vw,3rem)", fontWeight:800, color:"#fff" }}>Certifications &amp; Registrations</h1>
        </div>
      </div>

      <section>
        <div className="container">
          <div style={{ maxWidth:600, marginBottom:48 }}>
            <p className="section-label">Transparency First</p>
            <h2 className="section-title gold-line" style={{ marginBottom:12 }}>Verified Registrations</h2>
            <div className="divider" />
            <p className="section-body">
              All registrations listed below are genuine and issued by the respective Government of India authorities. Certificate scans will be displayed on this page upon verification.
            </p>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:24 }}>
            {certs.map(c => (
              <div key={c.code} style={{ border:`1.5px solid ${c.status==="Active" ? "rgba(184,151,46,0.3)" : "#ddd"}`, borderRadius:8, overflow:"hidden" }} className="card-hover">
                <div style={{ background:`linear-gradient(135deg,${c.color},${c.color}cc)`, padding:"24px 28px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <span style={{ fontWeight:800, fontSize:"1.3rem", color:"#fff", letterSpacing:"0.06em" }}>{c.code}</span>
                  <span style={{ background: c.status==="Active" ? GOLD : "#999", color:"#fff", fontSize:"0.65rem", fontWeight:700, padding:"4px 12px", borderRadius:12, letterSpacing:"0.06em" }}>
                    {c.status}
                  </span>
                </div>
                <div style={{ padding:24 }}>
                  <h3 style={{ fontSize:"0.9rem", fontWeight:700, color:NAVY, marginBottom:12 }}>{c.full}</h3>
                  <p style={{ fontSize:"0.83rem", color:"#666", lineHeight:1.75, marginBottom:16 }}>{c.desc}</p>
                  <div style={{ background:"#f8f8f8", borderRadius:4, padding:"10px 14px", display:"flex", alignItems:"center", gap:8 }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#aaa" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                    <span style={{ fontSize:"0.75rem", color:"#aaa" }}>{c.status==="Active" ? "Certificate available on request" : "Registration in progress"}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop:40, background:"#fffdf0", border:`1.5px solid rgba(184,151,46,0.25)`, borderRadius:6, padding:24 }}>
            <p style={{ fontSize:"0.85rem", color:"#666", lineHeight:1.8 }}>
              <strong style={{ color:NAVY }}>Note:</strong> Certificate images are available upon formal request and are shared with genuine trade partners as part of the buyer onboarding process. We do not publicly display scanned certificates to protect document integrity.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

// ========== CONTACT PAGE ==========
function ContactPage() {
  const [form, setForm] = useState({ name:"", company:"", email:"", phone:"", country:"", message:"", type:"Buyer" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ paddingTop:70 }}>
      <div style={{ background:NAVY, padding:"70px 0 60px" }}>
        <div className="container">
          <p style={{ fontSize:"0.72rem", letterSpacing:"0.18em", textTransform:"uppercase", color:LIGHT_GOLD, fontWeight:600, marginBottom:12 }}>Contact</p>
          <h1 style={{ fontSize:"clamp(2rem,4vw,3rem)", fontWeight:800, color:"#fff" }}>Get in Touch</h1>
        </div>
      </div>

      <section>
        <div className="container" style={{ display:"grid", gridTemplateColumns:"1fr 1.4fr", gap:64, alignItems:"start" }}>
          {/* LEFT */}
          <div>
            <p className="section-label">Contact Information</p>
            <h2 className="section-title gold-line" style={{ marginBottom:12 }}>Crossroads Overseas<br />Pvt. Ltd.</h2>
            <div className="divider" />

            {[
              { label:"Registered Address", icon:"📍", value:"[Corporate Registered Address]\nIndia" },
              { label:"Business Email", icon:"✉️", value:"info@crossroadsoverseas.com" },
              { label:"Phone", icon:"📞", value:"+91 XXXXX XXXXX" },
              { label:"WhatsApp Business", icon:"💬", value:"+91 XXXXX XXXXX" },
            ].map(item => (
              <div key={item.label} style={{ display:"flex", gap:16, marginBottom:24, padding:20, background:OFF_WHITE, borderRadius:6 }}>
                <span style={{ fontSize:"1.3rem" }}>{item.icon}</span>
                <div>
                  <div style={{ fontSize:"0.7rem", color:"#aaa", textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:4 }}>{item.label}</div>
                  <div style={{ fontSize:"0.88rem", color:NAVY, fontWeight:500, whiteSpace:"pre-line" }}>{item.value}</div>
                </div>
              </div>
            ))}

            <div style={{ marginTop:8, padding:20, background:`linear-gradient(135deg,${NAVY},#1a3080)`, borderRadius:6 }}>
              <p style={{ fontSize:"0.78rem", color:"rgba(255,255,255,0.5)", textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:8 }}>Business Hours</p>
              <p style={{ fontSize:"0.88rem", color:"#fff" }}>Monday – Saturday: 9:00 AM – 6:00 PM IST</p>
              <p style={{ fontSize:"0.82rem", color:"rgba(255,255,255,0.55)", marginTop:4 }}>Closed on national holidays</p>
            </div>
          </div>

          {/* RIGHT — FORM */}
          <div style={{ background:OFF_WHITE, padding:36, borderRadius:8, border:"1px solid #e8e8e8" }}>
            {submitted ? (
              <div style={{ textAlign:"center", padding:"40px 0" }}>
                <div style={{ width:64, height:64, background:`linear-gradient(135deg,${GOLD},${LIGHT_GOLD})`, borderRadius:50, margin:"0 auto 20px", display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <h3 style={{ color:NAVY, fontWeight:700, fontSize:"1.3rem", marginBottom:12 }}>Inquiry Received</h3>
                <p style={{ color:"#666", lineHeight:1.7, fontSize:"0.9rem" }}>Thank you for reaching out. We will review your inquiry and respond within 1–2 business days.</p>
                <button className="btn-gold" style={{ marginTop:24 }} onClick={() => setSubmitted(false)}>Send Another Inquiry</button>
              </div>
            ) : (
              <>
                <h3 style={{ fontSize:"1.1rem", fontWeight:700, color:NAVY, marginBottom:6 }}>Send an Inquiry</h3>
                <p style={{ fontSize:"0.83rem", color:"#888", marginBottom:24 }}>All fields marked * are required.</p>
                <div style={{ display:"flex", gap:12, marginBottom:12 }}>
                  {["Buyer","Supplier","Other"].map(t => (
                    <button key={t} onClick={() => setForm(f => ({...f, type:t}))}
                      style={{ flex:1, padding:"9px 0", borderRadius:3, border:`1.5px solid ${form.type===t ? GOLD : "#ddd"}`, background:form.type===t ? "#fffdf0" : "#fff", color:form.type===t ? NAVY : "#888", fontSize:"0.8rem", fontWeight:600, cursor:"pointer", fontFamily:"Poppins,sans-serif", transition:"all 0.2s" }}>
                      {t}
                    </button>
                  ))}
                </div>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:12 }}>
                  <input className="form-field" placeholder="Full Name *" value={form.name} onChange={e => setForm(f => ({...f, name:e.target.value}))} />
                  <input className="form-field" placeholder="Company Name" value={form.company} onChange={e => setForm(f => ({...f, company:e.target.value}))} />
                  <input className="form-field" placeholder="Email Address *" type="email" value={form.email} onChange={e => setForm(f => ({...f, email:e.target.value}))} />
                  <input className="form-field" placeholder="Phone / WhatsApp" value={form.phone} onChange={e => setForm(f => ({...f, phone:e.target.value}))} />
                </div>
                <input className="form-field" placeholder="Country" value={form.country} onChange={e => setForm(f => ({...f, country:e.target.value}))} style={{ marginBottom:12 }} />
                <textarea className="form-field" placeholder="Your Message / Requirement *" rows={5} value={form.message} onChange={e => setForm(f => ({...f, message:e.target.value}))} style={{ resize:"vertical", marginBottom:18 }} />
                <p style={{ fontSize:"0.72rem", color:"#aaa", lineHeight:1.7, marginBottom:20 }}>
                  By submitting this form, you agree to our Privacy Policy. Your information will only be used to respond to your inquiry.
                </p>
                <button className="btn-gold" style={{ width:"100%" }} onClick={handleSubmit}>Submit Inquiry →</button>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

// ========== FOOTER ==========
function Footer({ setActivePage }) {
  const year = new Date().getFullYear();
  return (
    <footer style={{ background:"#080f22", color:"rgba(255,255,255,0.55)", paddingTop:60 }}>
      <div className="container">
        <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1.2fr", gap:48, paddingBottom:48, borderBottom:"1px solid rgba(255,255,255,0.08)" }}>
          {/* Brand */}
          <div>
            <div style={{ marginBottom:20 }}>
              <span style={{ fontWeight:800, fontSize:"1.1rem", color:"#fff", letterSpacing:"0.04em", display:"block", lineHeight:1.1 }}>CROSSROADS</span>
              <span style={{ fontWeight:400, fontSize:"0.6rem", color:LIGHT_GOLD, letterSpacing:"0.22em", textTransform:"uppercase" }}>OVERSEAS PVT. LTD.</span>
            </div>
            <p style={{ fontSize:"0.83rem", lineHeight:1.8, marginBottom:20, maxWidth:260 }}>
              A professionally structured merchant exporter of 100% Cotton Knitted T-Shirts (HS: 610910) based in India.
            </p>
            <div style={{ display:"flex", gap:10 }}>
              <a href="#" style={{ width:34, height:34, background:"rgba(255,255,255,0.06)", borderRadius:4, display:"flex", alignItems:"center", justifyContent:"center", color:"rgba(255,255,255,0.6)", transition:"all 0.2s", textDecoration:"none" }}
                onMouseOver={e => { e.currentTarget.style.background = GOLD; e.currentTarget.style.color="#fff"; }}
                onMouseOut={e => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.color="rgba(255,255,255,0.6)"; }}>
                {Icons.linkedin}
              </a>
              <a href={`https://wa.me/91XXXXXXXXXX?text=Hello%2C%20I%20would%20like%20to%20inquire%20about%20your%20products.`} target="_blank" rel="noreferrer"
                style={{ width:34, height:34, background:"rgba(255,255,255,0.06)", borderRadius:4, display:"flex", alignItems:"center", justifyContent:"center", color:"rgba(255,255,255,0.6)", transition:"all 0.2s", textDecoration:"none" }}
                onMouseOver={e => { e.currentTarget.style.background = "#25D366"; e.currentTarget.style.color="#fff"; }}
                onMouseOut={e => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.color="rgba(255,255,255,0.6)"; }}>
                {Icons.wa}
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 style={{ color:"#fff", fontSize:"0.78rem", fontWeight:700, letterSpacing:"0.1em", textTransform:"uppercase", marginBottom:18 }}>Navigation</h4>
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {NAV_LINKS.map(link => (
                <button key={link} className="footer-link" onClick={() => setActivePage(link)} style={{ textAlign:"left" }}>{link}</button>
              ))}
            </div>
          </div>

          {/* Legal */}
          <div>
            <h4 style={{ color:"#fff", fontSize:"0.78rem", fontWeight:700, letterSpacing:"0.1em", textTransform:"uppercase", marginBottom:18 }}>Legal</h4>
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {["Privacy Policy","Terms of Use","Disclaimer"].map(l => (
                <button key={l} className="footer-link" style={{ textAlign:"left" }}>{l}</button>
              ))}
            </div>
          </div>

          {/* Compliance */}
          <div>
            <h4 style={{ color:"#fff", fontSize:"0.78rem", fontWeight:700, letterSpacing:"0.1em", textTransform:"uppercase", marginBottom:18 }}>Registrations</h4>
            {[
              { label:"MSME Registered", sub:"Govt. of India" },
              { label:"GST Compliant", sub:"GSTIN Available" },
              { label:"IEC Holder", sub:"DGFT Issued" },
            ].map(r => (
              <div key={r.label} style={{ marginBottom:14 }}>
                <div style={{ fontSize:"0.82rem", color:"rgba(255,255,255,0.75)", fontWeight:600 }}>{r.label}</div>
                <div style={{ fontSize:"0.72rem", color:"rgba(255,255,255,0.35)" }}>{r.sub}</div>
              </div>
            ))}
            <div style={{ marginTop:20, padding:"12px 16px", background:"rgba(184,151,46,0.08)", borderLeft:`2px solid ${GOLD}`, borderRadius:2 }}>
              <p style={{ fontSize:"0.72rem", lineHeight:1.6, color:"rgba(255,255,255,0.4)" }}>
                [Registered Address]<br />India
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{ padding:"20px 0", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12 }}>
          <p style={{ fontSize:"0.75rem" }}>
            © {year} Crossroads Overseas Private Limited. All rights reserved.
          </p>
          <p style={{ fontSize:"0.72rem", color:"rgba(255,255,255,0.3)" }}>
            Merchant Exporter — India | HS Code: 610910
          </p>
        </div>
      </div>
    </footer>
  );
}

// ========== APP ==========
export default function App() {
  const [activePage, setActivePage] = useState("Home");

  const handleNav = (page) => {
    setActivePage(page);
    window.scrollTo({ top:0, behavior:"smooth" });
  };

  const renderPage = () => {
    switch(activePage) {
      case "Home": return <HomePage setActivePage={handleNav} />;
      case "About": return <AboutPage />;
      case "Products": return <ProductsPage setActivePage={handleNav} />;
      case "Quality": return <QualityPage />;
      case "Certifications": return <CertificationsPage />;
      case "Contact": return <ContactPage />;
      default: return <HomePage setActivePage={handleNav} />;
    }
  };

  return (
    <div style={{ width:"100%", minHeight:"100vh", overflowX:"hidden" }}>
      <style>{styles}</style>
      <Navbar activePage={activePage} setActivePage={handleNav} />
      <main style={{ width:"100%" }}>{renderPage()}</main>
      <Footer setActivePage={handleNav} />
      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/91XXXXXXXXXX?text=Hello%2C%20I%20would%20like%20to%20inquire%20about%20your%20export%20products."
        target="_blank" rel="noreferrer"
        className="wa-float"
        title="Chat on WhatsApp"
      >
        {Icons.wa}
      </a>
    </div>
  );
}