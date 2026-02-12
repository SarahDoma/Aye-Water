import { site } from "../data/site";

function makeWhatsAppLink() {
  const msg = encodeURIComponent(
    "Hi Aye Water, I’m interested in becoming a distributor. Please share requirements and pricing."
  );
  return `https://wa.me/${site.whatsapp.replace("+", "")}?text=${msg}`;
}

export default function DistributorCTA() {
  return (
    <section id="distributors" className="section" style={{ background: "transparent" }}>
      <div className="container">
        <div className="panel">
          <div className="title-divider" style={{ marginBottom: 10 }}>
            <h2 className="section-title" style={{ margin: 0 }}>
              Partner With Aye Water
            </h2>
          </div>

          <p className="section-subtitle" style={{ marginTop: 0, maxWidth: 760 }}>
            Join our network of distributors across Abuja &amp; Suleja. Get consistent supply and grow your customer base.
          </p>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 14,
              flexWrap: "wrap",
              marginTop: 14,
            }}
          >
            <div style={{ color: "var(--muted)", lineHeight: 1.7 }}>
              <b>Best for:</b> Retailers • Supermarkets • Offices • Event suppliers
            </div>

            <a className="btn btn-primary" href={makeWhatsAppLink()} target="_blank" rel="noreferrer">
              Apply on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
