import { Droplets, BottleWine, Recycle } from "lucide-react";
import { site } from "../data/site";

const products = [
  {
    icon: Droplets,
    title: "Sachet Water",
    desc: "Clean, affordable, and hygienically packaged for daily refreshment.",
  },
  {
    icon: BottleWine,
    title: "Bottled Water",
    desc: "Perfect for events, retail shops, and personal use.",
  },
  {
    icon: Recycle,
    title: "Dispenser Bottles (18.9L)",
    desc: "Reliable water supply for homes and offices.",
  },
];

function makeWhatsAppLink(productTitle) {
  const msg = encodeURIComponent(
    `Hi Aye Water, I want to order: ${productTitle}. Please share price and delivery details.`
  );
  return `https://wa.me/${site.whatsapp.replace("+", "")}?text=${msg}`;
}

export default function Products() {
  return (
    <section
      id="products"
      className="section"
    >
      <div className="container">
        <div className="panel">
          {/* Divider Title */}
          <div className="title-divider" style={{ marginBottom: 10 }}>
            <h2 className="section-title" style={{ margin: 0 }}>
              Our Products
            </h2>
          </div>

          <p className="section-subtitle" style={{ marginTop: 0 }}>
            Supplying homes, offices, retailers, and events across Abuja &amp; Suleja.
          </p>

          <div className="card-grid">
            {products.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.title} className="card" style={{ gridColumn: "span 4" }}>
                  <div
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 18,
                      background: "rgba(11,103,194,0.12)",
                      display: "grid",
                      placeItems: "center",
                      color: "var(--primary)",
                      marginBottom: 12,
                    }}
                  >
                    <Icon size={24} />
                  </div>

                  <div style={{ fontWeight: 900, fontSize: 18 }}>
                    {p.title}
                  </div>

                  <p
                    style={{
                      color: "var(--muted)",
                      marginTop: 8,
                      lineHeight: 1.6,
                    }}
                  >
                    {p.desc}
                  </p>

                  <div style={{ marginTop: 16 }}>
                    <a
                      className="btn btn-primary"
                      href={makeWhatsAppLink(p.title)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Order on WhatsApp
                    </a>
                  </div>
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
