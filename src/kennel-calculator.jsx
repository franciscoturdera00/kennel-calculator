import { useState } from "react";

const SNUB_NOSED_BREEDS = [
  "Affenpinscher (all breeds)", "Boston Terrier", "Boxer (all breeds)",
  "Brussels Griffon", "Bulldog (all breeds)", "Cane Corso", "Chow Chow",
  "Dogue de Bordeaux", "English Toy Spaniel", "Japanese Chin", "Lhasa Apso",
  "Mastiff (all breeds)", "Pit Bull", "Presa Canario", "Pug (all breeds)", "Pekingese"
];

const CRATE_SIZES = [
  { label: "XS",  dims: "48x32x33 cm", weight: "Up to 3 kg",  maxLength: 38, maxHeight: 30 },
  { label: "S",   dims: "58x39x40 cm", weight: "3-5 kg",      maxLength: 48, maxHeight: 38 },
  { label: "M",   dims: "73x46x54 cm", weight: "5-10 kg",     maxLength: 63, maxHeight: 50 },
  { label: "L",   dims: "91x61x66 cm", weight: "10-20 kg",    maxLength: 81, maxHeight: 62 },
  { label: "XL",  dims: "106x71x76 cm",weight: "20-30 kg",    maxLength: 96, maxHeight: 72 },
  { label: "XXL", dims: "122x81x89 cm",weight: "30+ kg",      maxLength: 999, maxHeight: 999 },
];

function getCrateSize(lengthCm, heightCm) {
  const reqL = lengthCm + 10;
  const reqH = heightCm + 10;
  return CRATE_SIZES.find(c => reqL <= c.maxLength && reqH <= c.maxHeight) || CRATE_SIZES[CRATE_SIZES.length - 1];
}

const PawIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <ellipse cx="5" cy="6" rx="2" ry="3"/>
    <ellipse cx="10" cy="3.5" rx="2" ry="2.5"/>
    <ellipse cx="15.5" cy="3.5" rx="2" ry="2.5"/>
    <ellipse cx="20" cy="6" rx="2" ry="3"/>
    <path d="M12 9c-4 0-7 2.5-7 6 0 2.5 1.5 4.5 3.5 5.5.8.4 2 .5 3.5.5s2.7-.1 3.5-.5C17.5 19.5 19 17.5 19 15c0-3.5-3-6-7-6z"/>
  </svg>
);

export default function KennelCalculator() {
  const [step, setStep] = useState(0);
  const [petType, setPetType] = useState(null);
  const [isSnubNosed, setIsSnubNosed] = useState(null);
  const [breedListOpen, setBreedListOpen] = useState(false);
  const [unit, setUnit] = useState("in");
  const [length, setLength] = useState("");
  const [height, setHeight] = useState("");
  const [error, setError] = useState("");

  const toCm = (val) => unit === "in" ? parseFloat(val) * 2.54 : parseFloat(val);

  const handleCalculate = () => {
    const l = parseFloat(length);
    const h = parseFloat(height);
    if (!length || !height || isNaN(l) || isNaN(h) || l <= 0 || h <= 0) {
      setError("Please enter valid measurements for both fields.");
      return;
    }
    setError("");
    setStep(2);
  };

  const reset = () => {
    setStep(0); setPetType(null); setIsSnubNosed(null);
    setLength(""); setHeight(""); setError(""); setUnit("in"); setBreedListOpen(false);
  };

  const crateResult = step === 2 ? getCrateSize(toCm(length), toCm(height)) : null;
  const crateIndex = crateResult ? CRATE_SIZES.findIndex(c => c.label === crateResult.label) : -1;

  return (
    <div style={{
      minHeight: "100vh", background: "#faf7f2", fontFamily: "'Lora', Georgia, serif",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "24px 16px"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:wght@400;500;600;700&family=DM+Sans:wght@300;400;500&display=swap');
        * { box-sizing: border-box; }
        .card { background:#fff; border-radius:24px; box-shadow:0 4px 40px rgba(0,0,0,0.08); max-width:520px; width:100%; overflow:hidden; }
        .hdr { background:#1a3a2a; padding:36px 40px 28px; position:relative; overflow:hidden; }
        .hdr::before { content:''; position:absolute; top:-40px; right:-40px; width:180px; height:180px; background:rgba(255,255,255,0.04); border-radius:50%; }
        .hdr::after  { content:''; position:absolute; bottom:-60px; left:-20px; width:140px; height:140px; background:rgba(255,255,255,0.03); border-radius:50%; }
        .body { padding:36px 40px; }
        .progress { display:flex; gap:8px; margin-bottom:28px; }
        .dot { height:4px; border-radius:4px; flex:1; transition:background 0.3s; }
        .pet-btn { border:2px solid #e8e0d4; border-radius:16px; padding:20px; cursor:pointer; transition:all 0.2s; background:#fff; display:flex; flex-direction:column; align-items:center; gap:10px; flex:1; }
        .pet-btn:hover { border-color:#1a3a2a; transform:translateY(-2px); }
        .pet-btn.on { border-color:#1a3a2a; background:#f0f5f2; }
        .snub-btn { border:2px solid #e8e0d4; border-radius:12px; padding:12px 16px; cursor:pointer; transition:all 0.2s; background:#fff; font-family:'DM Sans',sans-serif; font-size:15px; flex:1; }
        .snub-btn:hover { border-color:#1a3a2a; }
        .snub-btn.on { border-color:#1a3a2a; background:#f0f5f2; color:#1a3a2a; font-weight:500; }
        .inp { border:2px solid #e8e0d4; border-radius:12px; padding:14px 16px; font-size:18px; font-family:'DM Sans',sans-serif; width:100%; outline:none; transition:border 0.2s; color:#1a3a2a; background:#fff; }
        .inp:focus { border-color:#1a3a2a; }
        .unit-row { display:flex; border:2px solid #e8e0d4; border-radius:10px; overflow:hidden; }
        .unit-btn { padding:8px 18px; font-family:'DM Sans',sans-serif; font-size:14px; cursor:pointer; border:none; transition:all 0.2s; font-weight:500; }
        .cta { background:#1a3a2a; color:#fff; border:none; border-radius:14px; padding:16px 32px; font-family:'DM Sans',sans-serif; font-size:16px; font-weight:500; cursor:pointer; width:100%; transition:all 0.2s; letter-spacing:0.3px; }
        .cta:hover { background:#2a5a40; transform:translateY(-1px); box-shadow:0 4px 16px rgba(26,58,42,0.25); }
        .cta:disabled { background:#c5d4ca; cursor:not-allowed; transform:none; box-shadow:none; }
        .back { background:none; border:none; color:#8a9e92; font-family:'DM Sans',sans-serif; font-size:14px; cursor:pointer; padding:0; margin-bottom:20px; }
        .back:hover { color:#1a3a2a; }
        .seg { height:8px; border-radius:8px; flex:1; }
        .warn { background:#fff8ed; border:1.5px solid #f5c842; border-radius:12px; padding:14px 16px; display:flex; gap:10px; align-items:flex-start; }
        .result-lbl { font-size:72px; font-family:'Lora',serif; font-weight:700; color:#1a3a2a; line-height:1; }
        .divider { height:1px; background:#eee8df; margin:18px 0; }
        .ghost { background:none; border:2px solid #1a3a2a; color:#1a3a2a; border-radius:14px; padding:14px 32px; font-family:'DM Sans',sans-serif; font-size:15px; font-weight:500; cursor:pointer; width:100%; transition:all 0.2s; }
        .ghost:hover { background:#f0f5f2; }
        .shop { background:#f0f5f2; color:#1a3a2a; border:2px solid #1a3a2a; border-radius:14px; padding:15px 32px; font-family:'DM Sans',sans-serif; font-size:15px; font-weight:600; cursor:pointer; width:100%; transition:all 0.2s; }
        .shop:hover { background:#1a3a2a; color:#fff; }
        .breed-toggle { width:100%; background:none; border:1.5px solid #e8e0d4; border-radius:10px; padding:11px 14px; display:flex; justify-content:space-between; align-items:center; cursor:pointer; font-family:'DM Sans',sans-serif; font-size:13px; color:#5a6e62; transition:border 0.2s; margin-top:10px; }
        .breed-toggle:hover { border-color:#1a3a2a; }
        .breed-tag { background:#f0f5f2; color:#1a3a2a; border-radius:6px; padding:3px 9px; font-family:'DM Sans',sans-serif; font-size:12px; }
        .chevron { display:inline-block; transition:transform 0.2s; }
        @keyframes fadeUp { from { opacity:0; transform:translateY(14px); } to { opacity:1; transform:translateY(0); } }
        .fu { animation:fadeUp 0.3s ease forwards; }
      `}</style>

      <div className="card">
        {/* Header */}
        <div className="hdr">
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:6, position:"relative", zIndex:1 }}>
            <span style={{ color:"#8bc4a0" }}><PawIcon /></span>
            <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"#8bc4a0", letterSpacing:"1.5px", textTransform:"uppercase", fontWeight:500 }}>Starwood Pet Travel</span>
          </div>
          <h1 style={{ color:"#fff", fontSize:26, fontWeight:700, margin:0, lineHeight:1.3, position:"relative", zIndex:1 }}>
            Travel Kennel<br /><span style={{ color:"#8bc4a0" }}>Size Calculator</span>
          </h1>
          <p style={{ color:"#a0bfaa", fontFamily:"'DM Sans',sans-serif", fontSize:14, marginTop:10, marginBottom:0, position:"relative", zIndex:1 }}>
            Find the right IATA-compliant crate for your pet in under a minute.
          </p>
        </div>

        {/* Body */}
        <div className="body">
          <div className="progress">
            {[0,1,2].map(i => <div key={i} className="dot" style={{ background: i <= step ? "#1a3a2a" : "#e8e0d4" }} />)}
          </div>

          {/* ── STEP 0 ── */}
          {step === 0 && (
            <div className="fu">
              <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:15, color:"#5a6e62", marginBottom:20, marginTop:0 }}>Who's traveling?</p>
              <div style={{ display:"flex", gap:12, marginBottom:28 }}>
                {["Dog","Cat"].map(type => (
                  <button key={type}
                    className={"pet-btn" + (petType === type ? " on" : "")}
                    onClick={() => { setPetType(type); if (type === "Cat") { setIsSnubNosed("No"); } else { setIsSnubNosed(null); } }}
                  >
                    <span style={{ fontSize:40, lineHeight:1 }}>{type === "Dog" ? "🐶" : "🐱"}</span>
                    <span style={{ fontFamily:"'DM Sans',sans-serif", fontWeight:500, fontSize:15, color:"#1a3a2a" }}>{type}</span>
                  </button>
                ))}
              </div>

              {petType === "Dog" && (
                <div className="fu" style={{ marginBottom:28 }}>
                  <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:15, color:"#5a6e62", marginBottom:12 }}>
                    Is your dog a snub-nosed (brachycephalic) breed?
                  </p>
                  <div style={{ display:"flex", gap:10, marginBottom:10 }}>
                    {["Yes","No","Not sure"].map(opt => (
                      <button key={opt} className={"snub-btn" + (isSnubNosed === opt ? " on" : "")} onClick={() => setIsSnubNosed(opt)}>{opt}</button>
                    ))}
                  </div>

                  {/* Expandable breed list */}
                  <button className="breed-toggle" onClick={() => setBreedListOpen(o => !o)}>
                    <span>View full list of snub-nosed breeds</span>
                    <span className="chevron" style={{ transform: breedListOpen ? "rotate(180deg)" : "rotate(0deg)" }}>▾</span>
                  </button>
                  {breedListOpen && (
                    <div style={{ paddingTop:10, display:"flex", flexWrap:"wrap", gap:6 }}>
                      {SNUB_NOSED_BREEDS.map(b => <span key={b} className="breed-tag">{b}</span>)}
                    </div>
                  )}
                </div>
              )}

              <button className="cta" disabled={!petType || (petType === "Dog" && !isSnubNosed)} onClick={() => setStep(1)}>
                Continue →
              </button>
            </div>
          )}

          {/* ── STEP 1 ── */}
          {step === 1 && (
            <div className="fu">
              <button className="back" onClick={() => setStep(0)}>← Back</button>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
                <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:15, color:"#5a6e62", margin:0 }}>
                  Measure your {petType ? petType.toLowerCase() : "pet"}
                </p>
                <div className="unit-row">
                  {["in","cm"].map(u => (
                    <button key={u} className="unit-btn" onClick={() => setUnit(u)}
                      style={{ background: unit === u ? "#1a3a2a" : "#fff", color: unit === u ? "#fff" : "#5a6e62" }}>
                      {u}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ background:"#f7f3ee", borderRadius:16, padding:"20px", marginBottom:24, textAlign:"center" }}>
                <svg viewBox="0 0 280 120" width="100%" style={{ maxWidth:280 }}>
                  <ellipse cx="140" cy="75" rx="70" ry="30" fill="#d4e8da" opacity="0.6"/>
                  <circle cx="200" cy="55" r="22" fill="#d4e8da" opacity="0.8"/>
                  <line x1="72" y1="108" x2="210" y2="108" stroke="#1a3a2a" strokeWidth="1.5"/>
                  <text x="141" y="118" textAnchor="middle" fill="#1a3a2a" fontSize="11" fontFamily="DM Sans,sans-serif" fontWeight="600">A — Length (nose to tail)</text>
                  <line x1="240" y1="45" x2="240" y2="100" stroke="#1a3a2a" strokeWidth="1.5"/>
                  <text x="258" y="76" textAnchor="middle" fill="#1a3a2a" fontSize="11" fontFamily="DM Sans,sans-serif" fontWeight="600" transform="rotate(90,258,76)">B — Height</text>
                </svg>
              </div>

              <div style={{ display:"flex", gap:12, marginBottom:8 }}>
                <div style={{ flex:1 }}>
                  <label style={{ fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"#5a6e62", display:"block", marginBottom:6 }}>A — Nose to tail base</label>
                  <input className="inp" type="number" placeholder={unit === "in" ? "e.g. 24" : "e.g. 61"} value={length} onChange={e => setLength(e.target.value)} />
                </div>
                <div style={{ flex:1 }}>
                  <label style={{ fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"#5a6e62", display:"block", marginBottom:6 }}>B — Floor to head/ears</label>
                  <input className="inp" type="number" placeholder={unit === "in" ? "e.g. 18" : "e.g. 46"} value={height} onChange={e => setHeight(e.target.value)} />
                </div>
              </div>

              {error && <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"#c0392b", marginTop:8 }}>{error}</p>}

              <div style={{ marginTop:24 }}>
                <button className="cta" onClick={handleCalculate}>Calculate Crate Size</button>
              </div>
            </div>
          )}

          {/* ── STEP 2 ── */}
          {step === 2 && crateResult && (
            <div className="fu">
              <button className="back" onClick={() => setStep(1)}>← Adjust measurements</button>

              <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:14, color:"#8a9e92", marginBottom:4, marginTop:0, textTransform:"uppercase", letterSpacing:"1px" }}>
                Recommended crate
              </p>
              <div style={{ display:"flex", alignItems:"flex-end", gap:16, marginBottom:4 }}>
                <div className="result-lbl">{crateResult.label}</div>
                <div style={{ paddingBottom:12 }}>
                  <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:18, fontWeight:500, color:"#1a3a2a" }}>{crateResult.dims}</div>
                  <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:14, color:"#8a9e92" }}>{crateResult.weight}</div>
                </div>
              </div>

              <div style={{ display:"flex", gap:6, margin:"20px 0" }}>
                {CRATE_SIZES.map((c,i) => (
                  <div key={c.label} style={{ display:"flex", flexDirection:"column", alignItems:"center", flex:1, gap:4 }}>
                    <div className="seg" style={{ background: i === crateIndex ? "#1a3a2a" : i < crateIndex ? "#8bc4a0" : "#e8e0d4" }} />
                    <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, color: i === crateIndex ? "#1a3a2a" : "#b0c0b8", fontWeight: i === crateIndex ? 700 : 400 }}>{c.label}</span>
                  </div>
                ))}
              </div>

              {isSnubNosed === "Yes" && (
                <div className="warn fu" style={{ marginBottom:16 }}>
                  <span style={{ fontSize:18 }}>⚠️</span>
                  <div>
                    <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:14, fontWeight:600, color:"#7a5c00" }}>Brachycephalic breed note</div>
                    <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"#7a5c00", marginTop:3 }}>
                      Some airlines restrict snub-nosed breeds. Our coordinators will confirm airline compatibility before booking.
                    </div>
                  </div>
                </div>
              )}

              <div style={{ background:"#f7f3ee", borderRadius:14, padding:"14px 18px", marginBottom:20 }}>
                <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"#5a6e62" }}>
                  💡 Confirm measurements with our team before purchasing — even small errors can require a crate upgrade.
                </div>
              </div>

              {/* Shop This Crate — primary CTA */}
              <button className="shop" onClick={() => window.open("https://www.starwoodpet.com/kennel-calculator", "_blank")}>
                Shop This Crate ({crateResult.label}) →
              </button>

              <div className="divider" />

              <button className="cta" style={{ marginBottom:10 }} onClick={() => window.open("https://www.starwoodpet.com/quote-request", "_blank")}>
                Get a Quote
              </button>

              <button className="ghost" onClick={reset}>Start over</button>
            </div>
          )}
        </div>
      </div>

      <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:12, color:"#b0a898", marginTop:20, textAlign:"center" }}>
        Redesign concept · Original at starwoodpet.com/kennel-calculator
      </p>
    </div>
  );
}
