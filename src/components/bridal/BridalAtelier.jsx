
// "use client";
// import { useState } from "react";
// import { bridalPackages, bridalPortfolio, bridalStaff } from "@/lib/bridal/sample-data";

// const FILTERS = ["All", "Bridal Makeup", "Engagement Makeup", "Reception Makeup", "Pre-Bridal Skincare", "Groom Makeup and Grooming", "Wedding Day Packages"];

// // Home page colors
// const C = {
//   bg: "#FFF8F0",
//   card: "#FFFFFF",
//   plum: "#4A1D2E",
//   rose: "#A8526A",
//   roseLight: "#FDF0F2",
//   gold: "#C9A227",
//   text: "#3D1626",
//   muted: "#7A5A64",
//   border: "#EADCD6",
//   cream: "#FDF3EC",
// };

// // FIX: Same width as Home Header - 1280, not 1100
// const WRAP = { maxWidth: 1280, margin: "0 auto", padding: "0 32px", width: "100%", boxSizing: "border-box" };

// const inputStyle = { padding: 12, borderRadius: 12, border: `1px solid ${C.border}`, background: "white", fontSize: 14, width: "100%", boxSizing: "border-box" };
// const pillBtn = (active) => ({ padding: "8px 16px", borderRadius: 999, background: active ? C.plum : "white", color: active ? "white" : C.text, border: `1px solid ${C.border}`, cursor: "pointer", fontSize: 13, fontWeight: 500 });

// export default function BridalAtelier() {
//   const [filter, setFilter] = useState("All");
//   const [selectedId, setSelectedId] = useState(bridalPackages[0].id);
//   const [selectedAddOns, setSelectedAddOns] = useState([]);
//   const [portfolioFilter, setPortfolioFilter] = useState("All");
//   const [activeLook, setActiveLook] = useState(null);
//   const [brideName, setBrideName] = useState("");
//   const [phone, setPhone] = useState("");
//   const [weddingDate, setWeddingDate] = useState("");
//   const [venue, setVenue] = useState("");
//   const [partySize, setPartySize] = useState("");
//   const [enquiryDone, setEnquiryDone] = useState(false);
//   const [trialDate, setTrialDate] = useState("");
//   const [trialDone, setTrialDone] = useState(false);

//   const selectedPkg = bridalPackages.find((p) => p.id === selectedId);
//   const filtered = filter === "All" ? bridalPackages : bridalPackages.filter((p) => p.type === filter);
//   const filteredPortfolio = portfolioFilter === "All" ? bridalPortfolio : bridalPortfolio.filter((p) => p.category === portfolioFilter);
//   const addOnTotal = selectedAddOns.reduce((s, a) => s + a.price, 0);
//   const total = (selectedPkg?.price || 0) + addOnTotal;

//   const toggleAddOn = (addOn) => {
//     setSelectedAddOns((prev) => prev.some((a) => a.id === addOn.id) ? prev.filter((a) => a.id !== addOn.id) : [...prev, addOn]);
//   };

//   return (
//     <main style={{ background: C.bg, color: C.text, fontFamily: "Georgia, serif" }}>
//       {/* HERO */}
//       <section style={{ background: C.cream, padding: "80px 0 70px", overflow: "hidden" }}>
//         <div style={{ ...WRAP, display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 32, alignItems: "center" }}>
//           <div>
//             <p style={{ letterSpacing: "0.2em", fontSize: 12, color: C.rose, fontWeight: 700 }}>HAIR • SKIN • BRIDAL • SPA — NEDUMANGAD</p>
//             <h1 style={{ fontSize: 52, lineHeight: 1.1, margin: "16px 0", color: C.plum, fontWeight: 400 }}>Your wedding,<br />beautifully remembered.</h1>
//             <p style={{ color: C.muted, fontSize: 16, lineHeight: 1.7, maxWidth: 480 }}>Hair, skin, bridal and spa care in one calm studio. See real prices and durations, pick your expert, and book a slot in under two minutes.</p>
//             <div style={{ marginTop: 24, display: "flex", gap: 12, flexWrap: "wrap" }}>
//               <a href="#packages" style={{ background: C.rose, color: "white", padding: "12px 24px", borderRadius: 999, textDecoration: "none", fontSize: 14 }}>Explore packages</a>
//               <a href="#enquiry" style={{ background: "white", color: C.text, padding: "12px 24px", borderRadius: 999, border: `1px solid ${C.border}`, textDecoration: "none", fontSize: 14 }}>Enquire about your date</a>
//             </div>
//             <div style={{ marginTop: 24, display: "flex", gap: 10, flexWrap: "wrap" }}>
//               <span style={{ background: "white", padding: "8px 14px", borderRadius: 999, fontSize: 12, border: `1px solid ${C.border}` }}>✓ Hygiene & safety standards</span>
//               <span style={{ background: "white", padding: "8px 14px", borderRadius: 999, fontSize: 12, border: `1px solid ${C.border}` }}>UPI • Card • Pay at salon</span>
//             </div>
//           </div>
//           <div style={{ borderRadius: "200px 200px 20px 20px", overflow: "hidden", height: 420 }}>
//             <img src="/images/bridal-makeup.jpg" alt="Bridal" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
//           </div>
//         </div>
//       </section>

//       {/* PACKAGES */}
//       <section id="packages" style={{ padding: "56px 0" }}>
//         <div style={WRAP}>
//           <p style={{ letterSpacing: "0.2em", fontSize: 12, color: C.rose, fontWeight: 700 }}>MOST BOOKED</p>
//           <h2 style={{ fontSize: 42, color: C.plum, fontWeight: 400, margin: "8px 0 8px" }}>Bridal, Groom & Wedding Suites</h2>
//           <p style={{ color: C.muted, maxWidth: 600 }}>Transparent package pricing across bridal, engagement, reception, pre-bridal, groom & wedding day.</p>

//           <div style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "24px 0" }}>
//             {FILTERS.map((f) => (
//               <button key={f} onClick={() => setFilter(f)} style={pillBtn(filter === f)}>{f}</button>
//             ))}
//           </div>

//           <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: 20 }}>
//             {filtered.map((pkg) => (
//               <article key={pkg.id} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 20, overflow: "hidden", boxShadow: selectedId === pkg.id ? "0 8px 24px rgba(74,29,46,0.12)" : "none" }}>
//                 <div style={{ height: 220, overflow: "hidden" }}>
//                   <img src={pkg.image} alt={pkg.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
//                 </div>
//                 <div style={{ padding: 20 }}>
//                   <span style={{ fontSize: 11, letterSpacing: "0.12em", color: C.rose, fontWeight: 700 }}>{pkg.type.toUpperCase()} • {pkg.duration}</span>
//                   <h3 style={{ fontSize: 22, margin: "8px 0", color: C.plum, fontWeight: 500 }}>{pkg.name}</h3>
//                   <p style={{ fontSize: 14, color: C.muted }}>Starting from <b style={{ color: C.text, fontSize: 18 }}>₹{pkg.price.toLocaleString("en-IN")}</b></p>
//                   <ul style={{ padding: 0, listStyle: "none", margin: "12px 0", fontSize: 14, color: C.muted, lineHeight: 1.8 }}>
//                     {pkg.includes.map((i) => <li key={i}>• {i}</li>)}
//                   </ul>
//                   <div style={{ display: "flex", gap: 8 }}>
//                     <button onClick={() => { setSelectedId(pkg.id); setSelectedAddOns([]); }} style={{ flex: 1, padding: 12, borderRadius: 999, background: "#FFF0F2", border: `1px solid ${C.border}`, cursor: "pointer" }}>Customize Price</button>
//                     <button onClick={() => { setSelectedId(pkg.id); document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth" }); }} style={{ flex: 1, padding: 12, borderRadius: 999, background: C.rose, color: "white", border: "none", cursor: "pointer" }}>Enquire Date</button>
//                   </div>
//                 </div>
//               </article>
//             ))}
//           </div>

//           {selectedPkg && (
//             <div style={{ marginTop: 28, background: "#FDECEF", borderRadius: 20, padding: 24, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
//               <div>
//                 <span style={{ background: C.rose, color: "white", padding: "6px 12px", borderRadius: 999, fontSize: 11, fontWeight: 700 }}>CUSTOMIZE YOUR PACKAGE</span>
//                 <h3 style={{ fontSize: 28, color: C.plum, margin: "14px 0 6px" }}>{selectedPkg.name}</h3>
//                 <p style={{ color: C.muted, fontSize: 14 }}>Base ₹{selectedPkg.price.toLocaleString("en-IN")} + Add-ons ₹{addOnTotal.toLocaleString("en-IN")}</p>
//               </div>
//               <div style={{ background: "white", borderRadius: 16, padding: 18 }}>
//                 <p style={{ fontSize: 13, color: C.muted }}>Estimated Total</p>
//                 <p style={{ fontSize: 32, color: C.plum, margin: "4px 0" }}>₹{total.toLocaleString("en-IN")}</p>
//                 <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
//                   {selectedPkg.addOns.map((a) => (
//                     <button key={a.id} onClick={() => toggleAddOn(a)} style={{ padding: "8px 12px", borderRadius: 999, background: selectedAddOns.some((x) => x.id === a.id) ? C.plum : "white", color: selectedAddOns.some((x) => x.id === a.id) ? "white" : C.text, border: `1px solid ${C.border}`, cursor: "pointer", fontSize: 12 }}>
//                       {selectedAddOns.some((x) => x.id === a.id) ? "✓ " : "+ "}{a.name} (+₹{a.price})
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>
//       </section>

//       {/* PORTFOLIO */}
//       <section id="portfolio" style={{ padding: "56px 0", background: "#FFF6EE" }}>
//         <div style={WRAP}>
//           <p style={{ letterSpacing: "0.2em", fontSize: 12, color: C.rose, fontWeight: 700 }}>REAL BRIDES & GROOMS</p>
//           <h2 style={{ fontSize: 38, color: C.plum, fontWeight: 400 }}>The Bridal Portfolio</h2>
//           <div style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "18px 0 24px" }}>
//             {["All", "Bridal Makeup", "Engagement Makeup", "Reception Makeup", "Groom Makeup and Grooming"].map((f) => (
//               <button key={f} onClick={() => setPortfolioFilter(f)} style={pillBtn(portfolioFilter === f)}>{f}</button>
//             ))}
//           </div>
//           <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 20 }}>
//             {filteredPortfolio.map((item) => (
//               <button key={item.id} onClick={() => setActiveLook(item)} style={{ textAlign: "left", background: "white", border: `1px solid ${C.border}`, borderRadius: 20, overflow: "hidden", cursor: "pointer", padding: 0 }}>
//                 <div style={{ height: 320, overflow: "hidden", borderRadius: "20px 20px 100px 100px" }}>
//                   <img src={item.image} alt={item.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
//                 </div>
//                 <div style={{ padding: 18 }}>
//                   <h3 style={{ fontSize: 20, color: C.plum, margin: 0 }}>{item.title}</h3>
//                   <p style={{ fontSize: 13, color: C.muted, marginTop: 6 }}>{item.category} • Artist: {item.artist} • ★ [4.9]</p>
//                   <span style={{ display: "inline-block", marginTop: 12, padding: "10px 18px", borderRadius: 999, border: `1px solid ${C.rose}`, color: C.rose, fontSize: 13 }}>View Look →</span>
//                 </div>
//               </button>
//             ))}
//           </div>
//           {activeLook && (
//             <div onClick={() => setActiveLook(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16, zIndex: 50 }}>
//               <div onClick={(e) => e.stopPropagation()} style={{ background: "white", borderRadius: 20, padding: 20, maxWidth: 500, width: "100%" }}>
//                 <h3 style={{ color: C.plum }}>{activeLook.title}</h3><p style={{ color: C.muted }}>{activeLook.category} • {activeLook.artist}</p>
//                 <img src={activeLook.image} alt={activeLook.title} style={{ width: "100%", borderRadius: 16, marginTop: 12 }} />
//                 <button onClick={() => setActiveLook(null)} style={{ marginTop: 12, padding: "10px 18px", borderRadius: 999, background: C.plum, color: "white", border: "none" }}>Close</button>
//               </div>
//             </div>
//           )}
//         </div>
//       </section>

//       {/* ENQUIRY */}
//       <section id="enquiry" style={{ padding: "56px 0" }}>
//         <div style={WRAP}>
//           <p style={{ letterSpacing: "0.2em", fontSize: 12, color: C.rose, fontWeight: 700 }}>WEDDING DATE RESERVATION</p>
//           <h2 style={{ fontSize: 38, color: C.plum, fontWeight: 400 }}>Wedding Date Enquiry</h2>
//           <p style={{ color: C.muted }}>Reserve your wedding date with package estimate and lead-artist matching.</p>
//           <form onSubmit={(e) => { e.preventDefault(); setEnquiryDone(true); }} style={{ display: "grid", gap: 12, marginTop: 20, background: "white", border: `1px solid ${C.border}`, padding: 24, borderRadius: 20 }}>
//             <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
//               <input required value={brideName} onChange={(e) => setBrideName(e.target.value)} placeholder="Bride Name *" style={inputStyle} />
//               <input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone / WhatsApp *" style={inputStyle} />
//             </div>
//             <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
//               <input required type="date" value={weddingDate} onChange={(e) => setWeddingDate(e.target.value)} style={inputStyle} />
//               <input value={venue} onChange={(e) => setVenue(e.target.value)} placeholder="Wedding Venue / City" style={inputStyle} />
//             </div>
//             <input value={partySize} onChange={(e) => setPartySize(e.target.value)} placeholder="Party Size / Guests (e.g. 50)" type="number" style={inputStyle} />
//             <select value={selectedId} onChange={(e) => setSelectedId(e.target.value)} style={inputStyle}>
//               {bridalPackages.map((p) => <option key={p.id} value={p.id}>{p.name} — ₹{p.price.toLocaleString("en-IN")}</option>)}
//             </select>
//             <p><b>Estimated Total for {selectedPkg?.name}:</b> ₹{total.toLocaleString("en-IN")}</p>
//             <button type="submit" style={{ padding: 14, borderRadius: 999, background: C.plum, color: "white", border: "none", cursor: "pointer" }}>Submit Wedding Date Enquiry</button>
//             {enquiryDone && <p style={{ background: "#E6F4EA", padding: 12, borderRadius: 12 }}>✅ Thank you {brideName}! Enquiry noted for {weddingDate} at {venue || "venue to confirm"} — Party Size: {partySize || "—"}. We will confirm artist slot.</p>}
//           </form>
//         </div>
//       </section>

//       {/* TRIAL */}
//       <section id="trials" style={{ padding: "56px 0", background: C.plum, color: "white" }}>
//         <div style={{ ...WRAP, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
//           <div>
//             <p style={{ letterSpacing: "0.2em", fontSize: 12, color: "#E8B4C4", fontWeight: 700 }}>PRIVATE VANITY SESSION</p>
//             <h2 style={{ fontSize: 38, fontWeight: 400, margin: "10px 0" }}>Book Your Makeup Trial</h2>
//             <p style={{ color: "#EADCD6", lineHeight: 1.7 }}>Test foundation, eye look & hair with senior artists before wedding day.</p>
//             <div style={{ marginTop: 18, display: "grid", gap: 10 }}>
//               {bridalStaff.map((s) => (
//                 <div key={s.id} style={{ background: "rgba(255,255,255,0.08)", padding: 14, borderRadius: 16, border: "1px solid rgba(255,255,255,0.15)" }}>
//                   <b>{s.name}</b><br /><span style={{ fontSize: 13, color: "#EADCD6" }}>{s.role} • {s.specialty} • {s.experience} yrs</span>
//                 </div>
//               ))}
//             </div>
//           </div>
//           <form onSubmit={(e) => { e.preventDefault(); setTrialDone(true); }} style={{ background: "white", color: C.text, padding: 24, borderRadius: 20, display: "grid", gap: 12, alignContent: "start" }}>
//             <h3 style={{ color: C.plum, fontSize: 22, margin: 0 }}>Schedule Trial Appointment</h3>
//             <input required type="date" value={trialDate} onChange={(e) => setTrialDate(e.target.value)} style={inputStyle} />
//             <select style={inputStyle}><option>10:00 AM</option><option>11:30 AM</option><option>02:00 PM</option><option>04:30 PM</option></select>
//             <input placeholder="Desired Look (e.g. Soft bronze eye + rose lip)" style={inputStyle} />
//             <button type="submit" style={{ padding: 14, borderRadius: 999, background: C.rose, color: "white", border: "none", cursor: "pointer" }}>Confirm Makeup Trial</button>
//             {trialDone && <p style={{ background: "#E6F4EA", padding: 12, borderRadius: 12 }}>✅ Trial noted for {trialDate}. Artist will be assigned.</p>}
//           </form>
//         </div>
//       </section>
//     </main>
//   );
// }
"use client";
import { useState } from "react";
import { bridalPackages, bridalPortfolio, bridalStaff } from "@/lib/bridal/sample-data";

const FILTERS = ["All", "Bridal Makeup", "Engagement Makeup", "Reception Makeup", "Pre-Bridal Skincare", "Groom Makeup and Grooming", "Wedding Day Packages"];

const C = {
  bg: "#FFF8F0",
  card: "#FFFFFF",
  plum: "#4A1D2E",
  rose: "#A8526A",
  text: "#3D1626",
  muted: "#7A5A64",
  border: "#EADCD6",
  cream: "#FDF3EC",
};

const WRAP = { maxWidth: 1280, margin: "0 auto", padding: "0 32px", width: "100%", boxSizing: "border-box" };
const inputStyle = { padding: 12, borderRadius: 12, border: `1px solid ${C.border}`, background: "white", fontSize: 14, width: "100%", boxSizing: "border-box" };
const pillBtn = (active) => ({ padding: "8px 16px", borderRadius: 999, background: active ? C.plum : "white", color: active ? "white" : C.text, border: `1px solid ${C.border}`, cursor: "pointer", fontSize: 13, fontWeight: 500 });

export default function BridalAtelier() {
  const [filter, setFilter] = useState("All");
  const [selectedId, setSelectedId] = useState(bridalPackages[0].id);
  const [selectedAddOns, setSelectedAddOns] = useState([]);
  const [portfolioFilter, setPortfolioFilter] = useState("All");
  const [activeLook, setActiveLook] = useState(null);
  const [brideName, setBrideName] = useState("");
  const [phone, setPhone] = useState("");
  const [weddingDate, setWeddingDate] = useState("");
  const [venue, setVenue] = useState("");
  const [partySize, setPartySize] = useState("");
  const [enquiryDone, setEnquiryDone] = useState(false);
  const [trialDate, setTrialDate] = useState("");
  const [trialDone, setTrialDone] = useState(false);

  const selectedPkg = bridalPackages.find((p) => p.id === selectedId);
  const filtered = filter === "All" ? bridalPackages : bridalPackages.filter((p) => p.type === filter);
  const filteredPortfolio = portfolioFilter === "All" ? bridalPortfolio : bridalPortfolio.filter((p) => p.category === portfolioFilter);
  const addOnTotal = selectedAddOns.reduce((s, a) => s + a.price, 0);
  const total = (selectedPkg?.price || 0) + addOnTotal;

  const toggleAddOn = (addOn) => {
    setSelectedAddOns((prev) => prev.some((a) => a.id === addOn.id) ? prev.filter((a) => a.id !== addOn.id) : [...prev, addOn]);
  };

  return (
    <main style={{ background: C.bg, color: C.text, fontFamily: "Georgia, serif" }}>
      {/* HERO */}
      <section style={{ background: C.cream, padding: "80px 0 70px", overflow: "hidden" }}>
        <div style={{ ...WRAP, display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 32, alignItems: "center" }}>
          <div>
            <p style={{ letterSpacing: "0.2em", fontSize: 12, color: C.rose, fontWeight: 700 }}>HAIR • SKIN • BRIDAL • SPA — NEDUMANGAD</p>
            <h1 style={{ fontSize: 52, lineHeight: 1.1, margin: "16px 0", color: C.plum, fontWeight: 400 }}>Your wedding,<br />beautifully remembered.</h1>
            <p style={{ color: C.muted, fontSize: 16, lineHeight: 1.7, maxWidth: 480 }}>Hair, skin, bridal and spa care in one calm studio. See real prices and durations, pick your expert, and book a slot in under two minutes.</p>
            <div style={{ marginTop: 24, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a href="#packages" style={{ background: C.rose, color: "white", padding: "12px 24px", borderRadius: 999, textDecoration: "none", fontSize: 14 }}>Explore packages</a>
              <a href="#enquiry" style={{ background: "white", color: C.text, padding: "12px 24px", borderRadius: 999, border: `1px solid ${C.border}`, textDecoration: "none", fontSize: 14 }}>Enquire about your date</a>
            </div>
            <div style={{ marginTop: 24, display: "flex", gap: 10, flexWrap: "wrap" }}>
              <span style={{ background: "white", padding: "8px 14px", borderRadius: 999, fontSize: 12, border: `1px solid ${C.border}` }}>✓ Hygiene & safety standards</span>
              <span style={{ background: "white", padding: "8px 14px", borderRadius: 999, fontSize: 12, border: `1px solid ${C.border}` }}>UPI • Card • Pay at salon</span>
            </div>
          </div>
          <div style={{ borderRadius: "200px 200px 20px 20px", overflow: "hidden", height: 420 }}>
            <img src="/images/bridal-makeup.jpg" alt="Bridal" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        </div>
      </section>

      {/* PACKAGES */}
      <section id="packages" style={{ padding: "56px 0" }}>
        <div style={WRAP}>
          <p style={{ letterSpacing: "0.2em", fontSize: 12, color: C.rose, fontWeight: 700 }}>MOST BOOKED</p>
          <h2 style={{ fontSize: 42, color: C.plum, fontWeight: 400, margin: "8px 0 8px" }}>Bridal, Groom & Wedding Suites</h2>
          <p style={{ color: C.muted, maxWidth: 600 }}>Transparent package pricing across bridal, engagement, reception, pre-bridal, groom & wedding day.</p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "24px 0" }}>
            {FILTERS.map((f) => (
              <button key={f} onClick={() => setFilter(f)} style={pillBtn(filter === f)}>{f}</button>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: 20 }}>
            {filtered.map((pkg) => (
              <article key={pkg.id} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 20, overflow: "hidden", boxShadow: selectedId === pkg.id ? "0 8px 24px rgba(74,29,46,0.12)" : "none" }}>
                <div style={{ height: 220, overflow: "hidden" }}>
                  <img src={pkg.image} alt={pkg.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div style={{ padding: 20 }}>
                  <span style={{ fontSize: 11, letterSpacing: "0.12em", color: C.rose, fontWeight: 700 }}>{pkg.type.toUpperCase()} • {pkg.duration}</span>
                  <h3 style={{ fontSize: 22, margin: "8px 0", color: C.plum, fontWeight: 500 }}>{pkg.name}</h3>
                  <p style={{ fontSize: 14, color: C.muted }}>Starting from <b style={{ color: C.text, fontSize: 18 }}>₹{pkg.price.toLocaleString("en-IN")}</b></p>
                  <ul style={{ padding: 0, listStyle: "none", margin: "12px 0", fontSize: 14, color: C.muted, lineHeight: 1.8 }}>
                    {pkg.includes.map((i) => <li key={i}>• {i}</li>)}
                  </ul>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button onClick={() => { setSelectedId(pkg.id); setSelectedAddOns([]); }} style={{ flex: 1, padding: 12, borderRadius: 999, background: "#FFF0F2", border: `1px solid ${C.border}`, cursor: "pointer" }}>Customize Price</button>
                    <button onClick={() => { setSelectedId(pkg.id); document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth" }); }} style={{ flex: 1, padding: 12, borderRadius: 999, background: C.rose, color: "white", border: "none", cursor: "pointer" }}>Enquire Date</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          {selectedPkg && (
            <div style={{ marginTop: 28, background: "#FDECEF", borderRadius: 20, padding: 24, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              <div>
                <span style={{ background: C.rose, color: "white", padding: "6px 12px", borderRadius: 999, fontSize: 11, fontWeight: 700 }}>CUSTOMIZE YOUR PACKAGE</span>
                <h3 style={{ fontSize: 28, color: C.plum, margin: "14px 0 6px" }}>{selectedPkg.name}</h3>
                <p style={{ color: C.muted, fontSize: 14 }}>Base ₹{selectedPkg.price.toLocaleString("en-IN")} + Add-ons ₹{addOnTotal.toLocaleString("en-IN")}</p>
              </div>
              <div style={{ background: "white", borderRadius: 16, padding: 18 }}>
                <p style={{ fontSize: 13, color: C.muted }}>Estimated Total</p>
                <p style={{ fontSize: 32, color: C.plum, margin: "4px 0" }}>₹{total.toLocaleString("en-IN")}</p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {selectedPkg.addOns.map((a) => (
                    <button key={a.id} onClick={() => toggleAddOn(a)} style={{ padding: "8px 12px", borderRadius: 999, background: selectedAddOns.some((x) => x.id === a.id) ? C.plum : "white", color: selectedAddOns.some((x) => x.id === a.id) ? "white" : C.text, border: `1px solid ${C.border}`, cursor: "pointer", fontSize: 12 }}>
                      {selectedAddOns.some((x) => x.id === a.id) ? "✓ " : "+ "}{a.name} (+₹{a.price})
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" style={{ padding: "56px 0", background: "#FFF6EE" }}>
        <div style={WRAP}>
          <p style={{ letterSpacing: "0.2em", fontSize: 12, color: C.rose, fontWeight: 700 }}>REAL BRIDES & GROOMS</p>
          <h2 style={{ fontSize: 38, color: C.plum, fontWeight: 400 }}>The Bridal Portfolio</h2>
          <p style={{ color: C.muted }}>9 real looks across bridal, engagement, reception, pre-bridal, groom & wedding day.</p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "18px 0 24px" }}>
            {["All", "Bridal Makeup", "Engagement Makeup", "Reception Makeup", "Pre-Bridal Skincare", "Groom Makeup and Grooming", "Wedding Day Packages"].map((f) => (
              <button key={f} onClick={() => setPortfolioFilter(f)} style={pillBtn(portfolioFilter === f)}>{f}</button>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 20 }}>
            {filteredPortfolio.map((item) => (
              <button key={item.id} onClick={() => setActiveLook(item)} style={{ textAlign: "left", background: "white", border: `1px solid ${C.border}`, borderRadius: 20, overflow: "hidden", cursor: "pointer", padding: 0 }}>
                <div style={{ height: 320, overflow: "hidden", borderRadius: "20px 20px 100px 100px" }}>
                  <img src={item.image} alt={item.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div style={{ padding: 18 }}>
                  <h3 style={{ fontSize: 20, color: C.plum, margin: 0 }}>{item.title}</h3>
                  <p style={{ fontSize: 13, color: C.muted, marginTop: 6 }}>{item.category} • Artist: {item.artist} • ★ 4.9</p>
                  <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.6, marginTop: 8 }}>{item.description}</p>
                  <p style={{ fontSize: 12, color: C.text, marginTop: 8 }}>Client: <b>{item.brideName}</b></p>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 10 }}>
                    {item.tags.map((t) => (
                      <span key={t} style={{ fontSize: 11, background: "#FDF0F2", padding: "4px 10px", borderRadius: 999, border: `1px solid ${C.border}` }}>{t}</span>
                    ))}
                  </div>
                  <span style={{ display: "inline-block", marginTop: 12, padding: "10px 18px", borderRadius: 999, border: `1px solid ${C.rose}`, color: C.rose, fontSize: 13 }}>View Look →</span>
                </div>
              </button>
            ))}
          </div>
          {activeLook && (
            <div onClick={() => setActiveLook(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16, zIndex: 50 }}>
              <div onClick={(e) => e.stopPropagation()} style={{ background: "white", borderRadius: 20, padding: 20, maxWidth: 600, width: "100%", maxHeight: "90vh", overflowY: "auto" }}>
                <h3 style={{ color: C.plum, fontSize: 24, margin: 0 }}>{activeLook.title}</h3>
                <p style={{ color: C.muted, fontSize: 13 }}>{activeLook.category} • Artist: {activeLook.artist}</p>
                <img src={activeLook.image} alt={activeLook.title} style={{ width: "100%", borderRadius: 16, marginTop: 12, height: 320, objectFit: "cover" }} />
                <p style={{ color: C.text, fontSize: 14, lineHeight: 1.7, marginTop: 14 }}>{activeLook.description}</p>
                <p style={{ fontSize: 13, marginTop: 10 }}>Client: <b>{activeLook.brideName}</b> • Rating: ★ 4.9</p>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 10 }}>
                  {activeLook.tags.map((t) => (
                    <span key={t} style={{ fontSize: 12, background: "#FDF0F2", padding: "5px 12px", borderRadius: 999 }}>{t}</span>
                  ))}
                </div>
                <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
                  <button onClick={() => { setActiveLook(null); document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth" }); }} style={{ padding: "10px 18px", borderRadius: 999, background: C.rose, color: "white", border: "none" }}>Book This Look</button>
                  <button onClick={() => setActiveLook(null)} style={{ padding: "10px 18px", borderRadius: 999, background: C.plum, color: "white", border: "none" }}>Close</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ENQUIRY */}
      <section id="enquiry" style={{ padding: "56px 0" }}>
        <div style={WRAP}>
          <p style={{ letterSpacing: "0.2em", fontSize: 12, color: C.rose, fontWeight: 700 }}>WEDDING DATE RESERVATION</p>
          <h2 style={{ fontSize: 38, color: C.plum, fontWeight: 400 }}>Wedding Date Enquiry</h2>
          <p style={{ color: C.muted }}>Reserve your wedding date with package estimate and lead-artist matching.</p>
          <form onSubmit={(e) => { e.preventDefault(); setEnquiryDone(true); }} style={{ display: "grid", gap: 12, marginTop: 20, background: "white", border: `1px solid ${C.border}`, padding: 24, borderRadius: 20 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <input required value={brideName} onChange={(e) => setBrideName(e.target.value)} placeholder="Bride Name *" style={inputStyle} />
              <input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone / WhatsApp *" style={inputStyle} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <input required type="date" value={weddingDate} onChange={(e) => setWeddingDate(e.target.value)} style={inputStyle} />
              <input value={venue} onChange={(e) => setVenue(e.target.value)} placeholder="Wedding Venue / City" style={inputStyle} />
            </div>
            <input value={partySize} onChange={(e) => setPartySize(e.target.value)} placeholder="Party Size / Guests (e.g. 50)" type="number" style={inputStyle} />
            <select value={selectedId} onChange={(e) => setSelectedId(e.target.value)} style={inputStyle}>
              {bridalPackages.map((p) => <option key={p.id} value={p.id}>{p.name} — ₹{p.price.toLocaleString("en-IN")}</option>)}
            </select>
            <p><b>Estimated Total for {selectedPkg?.name}:</b> ₹{total.toLocaleString("en-IN")}</p>
            <button type="submit" style={{ padding: 14, borderRadius: 999, background: C.plum, color: "white", border: "none", cursor: "pointer" }}>Submit Wedding Date Enquiry</button>
            {enquiryDone && <p style={{ background: "#E6F4EA", padding: 12, borderRadius: 12 }}>✅ Thank you {brideName}! Enquiry noted for {weddingDate} at {venue || "venue to confirm"} — Party Size: {partySize || "—"}. We will confirm artist slot.</p>}
          </form>
        </div>
      </section>

      {/* TRIAL */}
      <section id="trials" style={{ padding: "56px 0", background: C.plum, color: "white" }}>
        <div style={{ ...WRAP, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
          <div>
            <p style={{ letterSpacing: "0.2em", fontSize: 12, color: "#E8B4C4", fontWeight: 700 }}>PRIVATE VANITY SESSION</p>
            <h2 style={{ fontSize: 38, fontWeight: 400, margin: "10px 0" }}>Book Your Makeup Trial</h2>
            <p style={{ color: "#EADCD6", lineHeight: 1.7 }}>Test foundation, eye look & hair with senior artists before wedding day.</p>
            <div style={{ marginTop: 18, display: "grid", gap: 10 }}>
              {bridalStaff.map((s) => (
                <div key={s.id} style={{ background: "rgba(255,255,255,0.08)", padding: 14, borderRadius: 16, border: "1px solid rgba(255,255,255,0.15)" }}>
                  <b>{s.name}</b><br /><span style={{ fontSize: 13, color: "#EADCD6" }}>{s.role} • {s.specialty} • {s.experience} yrs</span>
                </div>
              ))}
            </div>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); setTrialDone(true); }} style={{ background: "white", color: C.text, padding: 24, borderRadius: 20, display: "grid", gap: 12, alignContent: "start" }}>
            <h3 style={{ color: C.plum, fontSize: 22, margin: 0 }}>Schedule Trial Appointment</h3>
            <input required type="date" value={trialDate} onChange={(e) => setTrialDate(e.target.value)} style={inputStyle} />
            <select style={inputStyle}><option>10:00 AM</option><option>11:30 AM</option><option>02:00 PM</option><option>04:30 PM</option></select>
            <input placeholder="Desired Look (e.g. Soft bronze eye + rose lip)" style={inputStyle} />
            <button type="submit" style={{ padding: 14, borderRadius: 999, background: C.rose, color: "white", border: "none", cursor: "pointer" }}>Confirm Makeup Trial</button>
            {trialDone && <p style={{ background: "#E6F4EA", padding: 12, borderRadius: 12 }}>✅ Trial noted for {trialDate}. Artist will be assigned.</p>}
          </form>
        </div>
      </section>
    </main>
  );
}