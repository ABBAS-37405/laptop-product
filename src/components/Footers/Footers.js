// ============================================================
// FOOTER COMPONENT
// Links, contact info, social icons, copyright
// ============================================================

export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.footerGrid}>

        {/* Brand Column */}
        <div>
          <h3 style={styles.footerBrand}>💻 ProBook</h3>
          <p style={styles.footerText}>
            Pakistan's trusted laptop brand. Quality, performance, and value — all in one.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={styles.footerHead}>Quick Links</h4>
          {["Home", "Products", "About Us", "Blog", "Careers"].map(link => (
            <div key={link} style={styles.footerLink}>→ {link}</div>
          ))}
        </div>

        {/* Support */}
        <div>
          <h4 style={styles.footerHead}>Support</h4>
          {["FAQ", "Warranty", "Repair Center", "Driver Downloads", "Contact Us"].map(link => (
            <div key={link} style={styles.footerLink}>→ {link}</div>
          ))}
        </div>

        {/* Contact */}
        <div>
          <h4 style={styles.footerHead}>Contact</h4>
          <div style={styles.footerText}>📞 051-1234567</div>
          <div style={styles.footerText}>📧 info@probook.pk</div>
          <div style={styles.footerText}>📍 Rawalpindi, Punjab</div>
          {/* Social Icons */}
          <div style={{ marginTop: 14, display: "flex", gap: 12 }}>
            {["📘","📸","🐦","▶️"].map((icon, i) => (
              <span key={i} style={styles.socialIcon}>{icon}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={styles.footerBottom}>
        <span>© 2025 ProBook Pakistan. All rights reserved.</span>
        <span>Made with ❤️ in Pakistan 🇵🇰</span>
      </div>
    </footer>
  );
}

const styles = {
  footer:       { background: "#050510", padding: "60px 40px 20px" },
  footerGrid:   { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 36, maxWidth: 1100, margin: "0 auto 40px" },
  footerBrand:  { fontSize: "1.4rem", fontWeight: 800, color: "#a78bfa", marginBottom: 12 },
  footerHead:   { color: "#e2e8f0", fontWeight: 700, fontSize: "0.95rem", marginBottom: 14 },
  footerText:   { color: "#64748b", fontSize: "0.88rem", marginBottom: 8, lineHeight: 1.7 },
  footerLink:   { color: "#64748b", fontSize: "0.88rem", marginBottom: 8, cursor: "pointer" },
  socialIcon:   { fontSize: "1.4rem", cursor: "pointer" },
  footerBottom: { borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: 20, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10, color: "#475569", fontSize: "0.82rem", maxWidth: 1100, margin: "0 auto" },
};