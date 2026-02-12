import { pricing, site } from "../data/site";
import { Tag, MessageCircle } from "lucide-react";

function whatsappQuoteLink(item) {
  const priceText = item.price && item.price > 0 ? `₦${item.price}` : "Please share price";
  const msg = encodeURIComponent(
    `Hi Aye Water, I want to order/confirm price for: ${item.name} (${item.unit}). ${priceText}. My location is: `
  );
  return `https://wa.me/${site.whatsapp.replace("+", "")}?text=${msg}`;
}

function formatPrice(price) {
  if (!price || price <= 0) return "Contact for price";
  return `₦${price.toLocaleString()}`;
}

export default function Pricing() {
  const grouped = pricing.items.reduce((acc, item) => {
    acc[item.category] = acc[item.category] || [];
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <section id="pricing" className="section" style={{ background: "transparent" }}>
      <div className="container">
        {/* ✅ PANEL WRAPPER */}
        <div className="panel">
          {/* ✅ DIVIDER TITLE */}
          <div className="title-divider" style={{ marginBottom: 10 }}>
            <h2 className="section-title" style={{ margin: 0 }}>
              Price List
            </h2>
          </div>

          <p className="section-subtitle" style={{ marginTop: 0 }}>
            Quick estimates for Abuja &amp; Suleja. {pricing.note}
          </p>

          <div className="card-grid">
            {Object.entries(grouped).map(([category, items]) => (
              <div key={category} className="card" style={{ gridColumn: "span 6" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                  <div
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 14,
                      background: "rgba(11,103,194,0.10)",
                      display: "grid",
                      placeItems: "center",
                      color: "var(--primary)",
                    }}
                  >
                    <Tag size={20} />
                  </div>
                  <div style={{ fontWeight: 900, fontSize: 18 }}>{category}</div>
                </div>

                <div style={{ display: "grid", gap: 10 }}>
                  {items.map((item) => (
                    <div
                      key={item.name}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: 12,
                        padding: "12px 12px",
                        borderRadius: 14,
                        border: "1px solid var(--border)",
                        background: "rgba(255,255,255,0.6)",
                        alignItems: "center",
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 800 }}>{item.name}</div>
                        <div style={{ color: "var(--muted)", fontSize: 13 }}>{item.unit}</div>
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ fontWeight: 900, fontSize: 18, color: "var(--primary)" }}>
                          {formatPrice(item.price)}
                        </div>

                        <a
                          className="btn btn-outline"
                          style={{ height: 40, borderRadius: 12, padding: "0 12px" }}
                          href={whatsappQuoteLink(item)}
                          target="_blank"
                          rel="noreferrer"
                          title="Confirm / Order on WhatsApp"
                        >
                          <MessageCircle size={16} />
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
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
