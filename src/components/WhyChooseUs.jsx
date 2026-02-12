import { ShieldCheck, Factory, Truck, BadgeCheck } from "lucide-react";

const reasons = [
  { icon: Factory, title: "Hygienic Production", desc: "Clean processing with quality control checks." },
  { icon: BadgeCheck, title: "NAFDAC Registered", desc: "Built for trust and compliance." },
  { icon: Truck, title: "Reliable Distribution", desc: "Consistent supply for retailers and offices." },
  { icon: ShieldCheck, title: "Quality You Can Trust", desc: "Fresh taste, clear water, dependable service." },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why"
      className="section"
      style={{ background: "transparent" }}
    >
      <div className="container">
        {/* ✅ PANEL WRAPPER */}
        <div className="panel">
          {/* ✅ DIVIDER TITLE */}
          <div className="title-divider" style={{ marginBottom: 10 }}>
            <h2 className="section-title" style={{ margin: 0 }}>
              Why Customers Trust Aye Water
            </h2>
          </div>

          <p className="section-subtitle" style={{ marginTop: 0 }}>
            Simple, consistent, and dependable — made for everyday drinking and business supply.
          </p>

          <div className="card-grid">
            {reasons.map((r) => {
              const Icon = r.icon;
              return (
                <div key={r.title} className="card" style={{ gridColumn: "span 3" }}>
                  <div style={{ color: "var(--primary)" }}>
                    <Icon size={22} />
                  </div>
                  <div style={{ fontWeight: 800, marginTop: 10 }}>{r.title}</div>
                  <div style={{ color: "var(--muted)", marginTop: 6, lineHeight: 1.6 }}>{r.desc}</div>
                </div>
              );
            })}
          </div>

          <style>{`
            @media (max-width: 900px) {
              .card-grid > .card { grid-column: span 6 !important; }
            }
            @media (max-width: 560px) {
              .card-grid > .card { grid-column: span 12 !important; }
            }
          `}</style>
        </div>
      </div>
    </section>
  );
}
