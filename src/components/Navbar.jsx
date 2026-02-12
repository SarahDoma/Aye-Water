import { PhoneCall } from "lucide-react";
import { site } from "../data/site";
import logo from "../assets/aye-logo-glossy.svg";

export default function Navbar() {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        backdropFilter: "blur(10px)",
        background: "rgba(255,255,255,0.75)",
        borderBottom: "1px solid rgba(229,231,235,0.8)",
      }}
    >
      <div
        className="container"
        style={{
          height: 72,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        <a href="#top" style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <img src={logo} alt="Aye Water" style={{ height: 44, width: 44 }} />
          <div style={{ fontWeight: 800, fontSize: 18 }}>{site.name}</div>
        </a>

        <nav style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <a href="#products" style={{ color: "#334155", fontWeight: 600 }}>Products</a>
          <a href="#pricing" style={{ color: "#334155", fontWeight: 600 }}>Pricing</a>
          <a href="#why" style={{ color: "#334155", fontWeight: 600 }}>Why Us</a>
          <a href="#coverage" style={{ color: "#334155", fontWeight: 600 }}>Coverage</a>
          <a href="#distributors" style={{ color: "#334155", fontWeight: 600 }}>Distributors</a>
          <a href="#contact" style={{ color: "#334155", fontWeight: 600 }}>Contact</a>
        </nav>

        <a className="btn btn-outline" href={`tel:${site.phoneDial}`}>
          <PhoneCall size={18} />
          Call
        </a>
      </div>
    </header>
  );
}
