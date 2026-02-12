import { MapPin, PhoneCall, ShoppingBag, BadgeCheck, ShieldCheck, Truck } from "lucide-react";
import { site } from "../data/site";
import heroImg from "../assets/hero.png";

function makeWhatsAppLink() {
  const msg = encodeURIComponent(site.orderMessage);
  return `https://wa.me/${site.whatsapp.replace("+", "")}?text=${msg}`;
}

export default function Hero() {
  return (
    <section id="top" className="hero-wrap">
      <div className="container">
        <div className="hero-grid">
          {/* LEFT */}
          <div>
            <span className="badge">
              <MapPin size={16} /> Delivering across {site.markets.join(" & ")}
            </span>

            <h1 className="hero-title">
              Clean Water.
              <br />
              Delivered Across Abuja &amp; Suleja.
            </h1>

            <p className="hero-lead">
              Hygienically processed sachet, bottled, and dispenser water you can trust — produced in Suleja
              and delivered reliably across Abuja and its environs.
            </p>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a className="btn btn-primary" href={makeWhatsAppLink()} target="_blank" rel="noreferrer">
                <ShoppingBag size={18} />
                Order on WhatsApp
              </a>

              <a className="btn btn-outline" href={`tel:${site.phoneDial}`}>
                <PhoneCall size={18} />
                Call to Order
              </a>
            </div>

            {/* Trust badges like the mockup */}
            <div className="hero-badges">
              <span className="kpi">
                <BadgeCheck size={16} style={{ marginRight: 8, verticalAlign: "-3px" }} />
                NAFDAC Registered
              </span>
              <span className="kpi">
                <ShieldCheck size={16} style={{ marginRight: 8, verticalAlign: "-3px" }} />
                Hygienically Processed
              </span>
              <span className="kpi">
                <Truck size={16} style={{ marginRight: 8, verticalAlign: "-3px" }} />
                Reliable Distribution
              </span>
            </div>

            {/* Optional: quick highlights */}
            <div className="kpi-row">
              <span className="kpi">Sachet Water</span>
              <span className="kpi">Bottled Water</span>
              <span className="kpi">Dispenser Bottles (18.9L)</span>
            </div>
          </div>

          {/* RIGHT: VISUAL */}
          <img
  src={heroImg}
  alt="Aye Water products"
  style={{
    width: "100%",
    height: 500,
    objectFit: "contain",
    filter: "drop-shadow(0 22px 30px rgba(0,0,0,0.18))",
  }}
/>
        </div>
      </div>
    </section>
    
  );
}
