import { useState } from "react";

// ============================================================
// MAIN APP COMPONENT
// Yeh poora app ka entry point hai
// Har section ek alag component hai — React ki best practice
// ============================================================
export default function App() {
  return (
    <div style={styles.page}>
      <Introduction />
      <Features />
      <Gallery />
      <Reviews />
      <Footer />
    </div>
  );
}

// ============================================================
// 1. INTRODUCTION COMPONENT
// Laptop ka naam, tagline, price aur hero image
// ============================================================
function Introduction() {
  // useState — button click par color change karne ke liye
  const [added, setAdded] = useState(false);

  return (
    <section style={styles.hero}>
      {/* Background gradient overlay */}
      <div style={styles.heroBg} />

      <div style={styles.heroContent}>
        {/* Left side — text */}
        <div style={styles.heroText}>
          <span style={styles.badge}>🆕 New Launch 2025</span>
          <h1 style={styles.heroTitle}>
            ProBook <span style={styles.accent}>UltraX</span> 15
          </h1>
          <p style={styles.heroSub}>
            Pakistan's most powerful slim laptop — built for students,
            developers & creators. Blazing fast. All-day battery. Stunning display.
          </p>

          {/* Price section */}
          <div style={styles.priceRow}>
            <span style={styles.price}>Rs 189,999</span>
            <span style={styles.oldPrice}>Rs 219,999</span>
            <span style={styles.discount}>-14% OFF</span>
          </div>

          {/* CTA buttons */}
          <div style={styles.btnRow}>
            <button
              style={{ ...styles.btnPrimary, ...(added ? styles.btnAdded : {}) }}
              onClick={() => setAdded(!added)}
            >
              {added ? "✅ Added to Cart" : "🛒 Add to Cart"}
            </button>
            <button style={styles.btnOutline}>💡 Learn More</button>
          </div>
        </div>

        {/* Right side — laptop image */}
        <div style={styles.heroImgWrap}>
          <img
            src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80"
            alt="ProBook UltraX 15 Laptop"
            style={styles.heroImg}
          />
          {/* Floating badge on image */}
          <div style={styles.floatBadge}>⚡ i9 Processor</div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// 2. FEATURES COMPONENT
// Laptop ki key features cards mein display hongi
// ============================================================

// Feature ka data ek array mein — easy to update
const featuresData = [
  { icon: "🖥️", title: "4K OLED Display",   desc: "15.6\" 120Hz OLED panel with 100% DCI-P3 color gamut. Crystal clear visuals for editing & gaming." },
  { icon: "⚡", title: "Intel Core i9",      desc: "13th Gen Intel Core i9 processor with 24 cores — handles anything you throw at it." },
  { icon: "🧠", title: "32GB DDR5 RAM",      desc: "Ultra-fast DDR5 RAM ensures smooth multitasking, even with 50+ browser tabs open." },
  { icon: "💾", title: "1TB NVMe SSD",       desc: "PCIe Gen 4 SSD with 7000MB/s read speed. Boot in 3 seconds, open apps instantly." },
  { icon: "🔋", title: "18-Hour Battery",    desc: "Massive 99Wh battery with 140W fast charging. Full charge in just 45 minutes." },
  { icon: "🎮", title: "RTX 4060 GPU",       desc: "NVIDIA GeForce RTX 4060 with 8GB VRAM — game, render, and create without limits." },
  { icon: "📷", title: "4K Webcam",          desc: "Built-in 4K webcam with AI background removal and noise cancellation for clear calls." },
  { icon: "🔒", title: "Fingerprint + Face", desc: "Windows Hello fingerprint & IR face recognition — login in under a second, securely." },
];

function Features() {
  // useState — hover effect ke liye card index track karna
  const [hovered, setHovered] = useState(null);

  return (
    <section style={styles.section}>
      {/* Section heading */}
      <div style={styles.sectionHead}>
        <h2 style={styles.sectionTitle}>⚙️ Key Features</h2>
        <p style={styles.sectionSub}>Everything you need, nothing you don't.</p>
        <div style={styles.titleLine} />
      </div>

      {/* Features grid */}
      <div style={styles.featGrid}>
        {featuresData.map((f, i) => (
          <div
            key={i}
            style={{
              ...styles.featCard,
              ...(hovered === i ? styles.featCardHover : {}),
            }}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          >
            {/* Icon */}
            <div style={styles.featIcon}>{f.icon}</div>
            {/* Title */}
            <h3 style={styles.featTitle}>{f.title}</h3>
            {/* Description */}
            <p style={styles.featDesc}>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ============================================================
// 3. GALLERY COMPONENT
// Laptop ki different angle images
// ============================================================

// Gallery images — Unsplash se real laptop photos
const galleryImages = [
  { url: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=500&q=80", caption: "Front View"       },
  { url: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&q=80", caption: "Side Profile"     },
  { url: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&q=80", caption: "Keyboard & Trackpad" },
  { url: "https://images.unsplash.com/photo-1602080858428-57174f9431cf?w=500&q=80", caption: "Display Quality"  },
  { url: "https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=500&q=80", caption: "Workspace Setup"  },
  { url: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=500&q=80", caption: "Ports & Connectivity" },
];

function Gallery() {
  // useState — selected image ka index
  const [selected, setSelected] = useState(0);

  return (
    <section style={{ ...styles.section, background: "#0f0f1a" }}>
      <div style={styles.sectionHead}>
        <h2 style={styles.sectionTitle}>📸 Product Gallery</h2>
        <p style={styles.sectionSub}>See it from every angle.</p>
        <div style={styles.titleLine} />
      </div>

      {/* Main big image */}
      <div style={styles.mainImgWrap}>
        <img
          src={galleryImages[selected].url}
          alt={galleryImages[selected].caption}
          style={styles.mainImg}
        />
        {/* Caption overlay */}
        <div style={styles.imgCaption}>{galleryImages[selected].caption}</div>
      </div>

      {/* Thumbnail strip */}
      <div style={styles.thumbRow}>
        {galleryImages.map((img, i) => (
          <img
            key={i}
            src={img.url}
            alt={img.caption}
            style={{
              ...styles.thumb,
              ...(selected === i ? styles.thumbActive : {}),
            }}
            onClick={() => setSelected(i)}
          />
        ))}
      </div>
    </section>
  );
}

// ============================================================
// 4. REVIEWS COMPONENT
// Customer reviews with star ratings
// ============================================================

// Reviews data
const reviewsData = [
  { name: "Ahmed Raza",    city: "Lahore",     stars: 5, text: "Absolutely amazing laptop! Battery life is insane, lasts my full college day easily. Display is gorgeous for video editing.",        avatar: "https://i.pravatar.cc/60?img=11" },
  { name: "Sara Khan",     city: "Karachi",    stars: 5, text: "I'm a developer and this handles everything — VS Code, Docker, multiple VMs — all running smoothly. Best purchase ever!",            avatar: "https://i.pravatar.cc/60?img=47" },
  { name: "Bilal Mahmood", city: "Rawalpindi", stars: 4, text: "Great performance and build quality. The keyboard feel is premium. Slight fan noise under heavy load but nothing unbearable.",        avatar: "https://i.pravatar.cc/60?img=15" },
  { name: "Fatima Noor",   city: "Islamabad",  stars: 5, text: "Switched from a MacBook and honestly don't miss it. This screen is just as good, and the price is half. Highly recommended!",        avatar: "https://i.pravatar.cc/60?img=38" },
  { name: "Usman Ali",     city: "Faisalabad", stars: 4, text: "Perfect for gaming and streaming. RTX 4060 handles all modern games at high settings. Delivery was fast too!",                       avatar: "https://i.pravatar.cc/60?img=22" },
  { name: "Zara Siddiqui", city: "Multan",     stars: 5, text: "Used it for 3D modeling in Blender — renders are super fast. The build is solid and premium. Very happy with this purchase.",         avatar: "https://i.pravatar.cc/60?img=49" },
];

// Helper: render stars based on number
function Stars({ count }) {
  return (
    <div style={styles.stars}>
      {[1,2,3,4,5].map(n => (
        <span key={n} style={{ color: n <= count ? "#f59e0b" : "#334155", fontSize: "1rem" }}>★</span>
      ))}
    </div>
  );
}

function Reviews() {
  const [hovered, setHovered] = useState(null);

  // Average rating calculate karna
  const avg = (reviewsData.reduce((s, r) => s + r.stars, 0) / reviewsData.length).toFixed(1);

  return (
    <section style={styles.section}>
      <div style={styles.sectionHead}>
        <h2 style={styles.sectionTitle}>💬 Customer Reviews</h2>
        <p style={styles.sectionSub}>
          ⭐ {avg} / 5 &nbsp;·&nbsp; {reviewsData.length} verified reviews
        </p>
        <div style={styles.titleLine} />
      </div>

      {/* Reviews grid */}
      <div style={styles.reviewGrid}>
        {reviewsData.map((r, i) => (
          <div
            key={i}
            style={{
              ...styles.reviewCard,
              ...(hovered === i ? styles.reviewCardHover : {}),
            }}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          >
            {/* Reviewer info row */}
            <div style={styles.reviewerRow}>
              <img src={r.avatar} alt={r.name} style={styles.avatar} />
              <div>
                <div style={styles.reviewerName}>{r.name}</div>
                <div style={styles.reviewerCity}>📍 {r.city}</div>
              </div>
            </div>

            {/* Stars */}
            <Stars count={r.stars} />

            {/* Review text */}
            <p style={styles.reviewText}>"{r.text}"</p>

            {/* Verified badge */}
            <span style={styles.verifiedBadge}>✅ Verified Purchase</span>
          </div>
        ))}
      </div>
    </section>
  );
}

// ============================================================
// 5. FOOTER COMPONENT
// Links, contact, copyright
// ============================================================
function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.footerGrid}>

        {/* Brand column */}
        <div>
          <h3 style={styles.footerBrand}>💻 ProBook</h3>
          <p style={styles.footerText}>
            Pakistan's trusted laptop brand. Quality, performance, and value — all in one.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h4 style={styles.footerHead}>Quick Links</h4>
          {["Home", "Products", "About Us", "Blog", "Careers"].map(l => (
            <div key={l} style={styles.footerLink}>→ {l}</div>
          ))}
        </div>

        {/* Support */}
        <div>
          <h4 style={styles.footerHead}>Support</h4>
          {["FAQ", "Warranty", "Repair Center", "Driver Downloads", "Contact Us"].map(l => (
            <div key={l} style={styles.footerLink}>→ {l}</div>
          ))}
        </div>

        {/* Contact */}
        <div>
          <h4 style={styles.footerHead}>Contact</h4>
          <div style={styles.footerText}>📞 051-1234567</div>
          <div style={styles.footerText}>📧 info@probook.pk</div>
          <div style={styles.footerText}>📍 Rawalpindi, Punjab</div>
          {/* Social icons */}
          <div style={{ marginTop: 14, display: "flex", gap: 12 }}>
            {["📘","📸","🐦","▶️"].map((ic, i) => (
              <span key={i} style={styles.socialIcon}>{ic}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={styles.footerBottom}>
        <span>© 2025 ProBook Pakistan. All rights reserved.</span>
        <span>Made with ❤️ in Pakistan 🇵🇰</span>
      </div>
    </footer>
  );
}

// ============================================================
// STYLES OBJECT
// CSS-in-JS — React mein styles objects ki tarah likhte hain
// JSS nahi use kiya — pure React style prop
// ============================================================
const styles = {
  /* ---- PAGE ---- */
  page:            { fontFamily: "'Segoe UI', sans-serif", background: "#0a0a1a", color: "#f1f5f9", minHeight: "100vh" },

  /* ---- HERO ---- */
  hero:            { position: "relative", padding: "70px 40px 60px", overflow: "hidden" },
  heroBg:          { position: "absolute", inset: 0, background: "linear-gradient(135deg,#0f0c29,#302b63,#24243e)", zIndex: 0 },
  heroContent:     { position: "relative", zIndex: 1, maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", gap: 50, flexWrap: "wrap" },
  heroText:        { flex: 1, minWidth: 280 },
  badge:           { background: "rgba(124,58,237,0.25)", border: "1px solid rgba(124,58,237,0.5)", color: "#c4b5fd", padding: "5px 14px", borderRadius: 20, fontSize: "0.78rem", fontWeight: 700 },
  heroTitle:       { fontSize: "3rem", fontWeight: 800, margin: "14px 0 10px", lineHeight: 1.15 },
  accent:          { background: "linear-gradient(90deg,#7c3aed,#06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" },
  heroSub:         { color: "#94a3b8", fontSize: "1rem", lineHeight: 1.8, marginBottom: 24, maxWidth: 480 },
  priceRow:        { display: "flex", alignItems: "center", gap: 14, marginBottom: 24, flexWrap: "wrap" },
  price:           { fontSize: "2rem", fontWeight: 800, color: "#34d399" },
  oldPrice:        { fontSize: "1.1rem", color: "#64748b", textDecoration: "line-through" },
  discount:        { background: "#fef08a", color: "#713f12", padding: "3px 10px", borderRadius: 20, fontSize: "0.78rem", fontWeight: 700 },
  btnRow:          { display: "flex", gap: 14, flexWrap: "wrap" },
  btnPrimary:      { background: "linear-gradient(135deg,#7c3aed,#06b6d4)", border: "none", borderRadius: 12, padding: "13px 28px", color: "#fff", fontWeight: 700, fontSize: "0.95rem", cursor: "pointer" },
  btnAdded:        { background: "linear-gradient(135deg,#10b981,#34d399)" },
  btnOutline:      { background: "transparent", border: "2px solid rgba(255,255,255,0.2)", borderRadius: 12, padding: "13px 28px", color: "#fff", fontWeight: 600, fontSize: "0.95rem", cursor: "pointer" },
  heroImgWrap:     { flex: 1, minWidth: 280, position: "relative", textAlign: "center" },
  heroImg:         { width: "100%", maxWidth: 520, borderRadius: 20, boxShadow: "0 30px 80px rgba(0,0,0,0.5)" },
  floatBadge:      { position: "absolute", top: 20, right: 20, background: "#7c3aed", color: "#fff", padding: "6px 14px", borderRadius: 20, fontSize: "0.8rem", fontWeight: 700, boxShadow: "0 4px 16px rgba(124,58,237,0.5)" },

  /* ---- SECTION COMMON ---- */
  section:         { padding: "70px 40px", background: "#0a0a1a" },
  sectionHead:     { textAlign: "center", marginBottom: 50 },
  sectionTitle:    { fontSize: "2rem", fontWeight: 800, marginBottom: 10 },
  sectionSub:      { color: "#94a3b8", fontSize: "0.95rem" },
  titleLine:       { width: 60, height: 4, background: "linear-gradient(90deg,#7c3aed,#06b6d4)", borderRadius: 2, margin: "12px auto 0" },

  /* ---- FEATURES ---- */
  featGrid:        { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))", gap: 20, maxWidth: 1100, margin: "0 auto" },
  featCard:        { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: "28px 22px", transition: "all .25s", cursor: "default" },
  featCardHover:   { transform: "translateY(-6px)", boxShadow: "0 16px 40px rgba(124,58,237,0.2)", borderColor: "rgba(124,58,237,0.4)" },
  featIcon:        { fontSize: "2.2rem", marginBottom: 14 },
  featTitle:       { fontSize: "1rem", fontWeight: 700, marginBottom: 8, color: "#e2e8f0" },
  featDesc:        { fontSize: "0.85rem", color: "#94a3b8", lineHeight: 1.7 },

  /* ---- GALLERY ---- */
  mainImgWrap:     { position: "relative", maxWidth: 820, margin: "0 auto 20px", borderRadius: 18, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" },
  mainImg:         { width: "100%", height: 420, objectFit: "cover", display: "block", transition: "opacity .3s" },
  imgCaption:      { position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(transparent,rgba(0,0,0,0.75))", color: "#fff", padding: "20px 24px", fontWeight: 600, fontSize: "1rem" },
  thumbRow:        { display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", maxWidth: 820, margin: "0 auto" },
  thumb:           { width: 100, height: 68, objectFit: "cover", borderRadius: 10, cursor: "pointer", border: "2px solid transparent", transition: "all .2s", opacity: 0.65 },
  thumbActive:     { border: "2px solid #7c3aed", opacity: 1, boxShadow: "0 0 12px rgba(124,58,237,0.5)" },

  /* ---- REVIEWS ---- */
  reviewGrid:      { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 20, maxWidth: 1100, margin: "0 auto" },
  reviewCard:      { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: "24px", transition: "all .25s", cursor: "default" },
  reviewCardHover: { transform: "translateY(-4px)", boxShadow: "0 12px 32px rgba(0,0,0,0.3)", borderColor: "rgba(6,182,212,0.35)" },
  reviewerRow:     { display: "flex", gap: 14, alignItems: "center", marginBottom: 12 },
  avatar:          { width: 52, height: 52, borderRadius: "50%", border: "2px solid rgba(124,58,237,0.5)" },
  reviewerName:    { fontWeight: 700, fontSize: "0.95rem" },
  reviewerCity:    { fontSize: "0.78rem", color: "#94a3b8" },
  stars:           { display: "flex", gap: 2, marginBottom: 10 },
  reviewText:      { fontSize: "0.88rem", color: "#cbd5e1", lineHeight: 1.75, fontStyle: "italic", marginBottom: 12 },
  verifiedBadge:   { fontSize: "0.72rem", background: "rgba(16,185,129,0.15)", color: "#6ee7b7", border: "1px solid rgba(16,185,129,0.25)", padding: "3px 10px", borderRadius: 20 },

  /* ---- FOOTER ---- */
  footer:          { background: "#050510", padding: "60px 40px 20px" },
  footerGrid:      { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 36, maxWidth: 1100, margin: "0 auto 40px" },
  footerBrand:     { fontSize: "1.4rem", fontWeight: 800, color: "#a78bfa", marginBottom: 12 },
  footerHead:      { color: "#e2e8f0", fontWeight: 700, fontSize: "0.95rem", marginBottom: 14 },
  footerText:      { color: "#64748b", fontSize: "0.88rem", marginBottom: 8, lineHeight: 1.7 },
  footerLink:      { color: "#64748b", fontSize: "0.88rem", marginBottom: 8, cursor: "pointer" },
  socialIcon:      { fontSize: "1.4rem", cursor: "pointer" },
  footerBottom:    { borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: 20, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10, color: "#475569", fontSize: "0.82rem", maxWidth: 1100, margin: "0 auto" },
};
