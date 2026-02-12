import { MapPin } from "lucide-react";

export default function Coverage() {
  return (
    <section id="coverage" className="section" style={{ background: "transparent" }}>
      <div className="container">
        <div className="panel">
          <div className="title-divider" style={{ marginBottom: 10 }}>
            <h2 className="section-title" style={{ margin: 0 }}>
              We Deliver To
            </h2>
          </div>

          <p className="section-subtitle" style={{ marginTop: 0 }}>
            Abuja (FCT), Suleja, and surrounding areas. Fast response and reliable supply.
          </p>

          <div className="card-grid">
            <div className="card" style={{ gridColumn: "span 7" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                <MapPin size={18} color="#0b67c2" />
                <div style={{ fontWeight: 900 }}>Coverage Highlights</div>
              </div>

              <ul style={{ margin: 0, paddingLeft: 18, color: "var(--muted)", lineHeight: 1.9 }}>
                <li>Homes &amp; offices (weekly supply available)</li>
                <li>Retail shops &amp; supermarkets</li>
                <li>Events: weddings, birthdays, corporate meetings</li>
              </ul>
            </div>

            <div className="card" style={{ gridColumn: "span 5" }}>
              <div style={{ fontWeight: 900, marginBottom: 10 }}>Note</div>
              <div style={{ color: "var(--muted)", lineHeight: 1.7 }}>
                For fastest delivery, send your <b>location</b>, <b>product type</b>, and <b>quantity</b> on WhatsApp.
              </div>
            </div>
          </div>

          <style>{`
            @media (max-width: 900px) {
              .card-grid > .card { grid-column: span 12 !important; }
            }
          `}</style>
        </div>
      </div>
    </section>
  );
}
