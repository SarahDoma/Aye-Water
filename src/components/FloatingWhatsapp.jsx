import { MessageCircle } from "lucide-react";
import { site } from "../data/site";

export default function FloatingWhatsApp() {
  const msg = encodeURIComponent(site.orderMessage);
  const href = `https://wa.me/${site.whatsapp.replace("+", "")}?text=${msg}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Order on WhatsApp"
      style={{
        position: "fixed",
        right: 18,
        bottom: 18,
        width: 56,
        height: 56,
        borderRadius: 18,
        background: "#16a34a",
        color: "white",
        display: "grid",
        placeItems: "center",
        boxShadow: "0 18px 34px rgba(0,0,0,0.25)",
        zIndex: 1000,
      }}
    >
      <MessageCircle size={24} />
    </a>
  );
}
