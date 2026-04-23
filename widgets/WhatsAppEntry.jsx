import cfg from "../config/whatsapp.config";
import WhatsAppWidget from "../components/WhatsAppWidget"; // o "../components/WhatsAppWidget" si lo moviste a /components

export default function WhatsAppEntry() {
  if (!cfg.enabled) return null;
  return <WhatsAppWidget {...cfg} />;
}
