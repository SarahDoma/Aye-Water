import { MapPin, PhoneCall } from "lucide-react";
import { site } from "../data/site";

function makeWhatsAppLink() {
  const msg = encodeURIComponent(site.orderMessage);
  return `https://wa.me/${site.whatsapp.replace("+", "")}?text=${msg}`;
}

export default function Footer() {
  return (
    <footer id="contact" style={{ background: "#071a33", color: "white" }}>
      <div className="container" style={{ padding: "44px 0" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 20 }}>
          <div>
            <div style={{ fontWeight: 900, fontSize: 20 }}>{site.name}</div>
            <div style={{ marginTop: 8, opacity: 0.9 }}>{site.tagline}</div>

            <div style={{ marginTop: 16, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a className="btn btn-primary" href={makeWhatsAppLink()} target="_blank" rel="noreferrer">
                Order on WhatsApp
              </a>
              <a className="btn btn-outline" href={`tel:${site.phoneDial}`} style={{ background: "transparent", color: "white", borderColor: "rgba(255,255,255,0.25)" }}>
                <PhoneCall size={18} />
                {site.phoneDisplay}
              </a>
            </div>
          </div>

          <div>
            <div style={{ fontWeight: 800, marginBottom: 10 }}>Address</div>
            <div style={{ display: "flex", gap: 10, alignItems: "flex-start", opacity: 0.9, lineHeight: 1.6 }}>
              <MapPin size={18} style={{ marginTop: 2 }} />
              <span>{site.address}</span>
            </div>

            <div style={{ marginTop: 12, opacity: 0.9 }}>
              Delivering across <b>{site.markets.join(" & ")}</b>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 28, opacity: 0.75, fontSize: 13 }}>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          footer .container > div { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
