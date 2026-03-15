import { FaWhatsapp } from "react-icons/fa";

type WhatsAppButtonProps = {
  phone?: string;
  message?: string;
  className?: string;
};

export default function WhatsAppButton({
  phone = "385923817208", // EsteFit: 092 3817 208 -> intl format
  message = "Pozdrav, zanima me rezervacija termina.",
  className = "",
}: WhatsAppButtonProps) {
  const href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp rezervacija"
      className={`fixed bottom-8 right-8 z-50 group grid place-items-center w-14 h-14 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full shadow-2xl shadow-green-500/40 hover:shadow-green-500/60 transition-all duration-300 hover:scale-110 ${className}`}
    >
      <FaWhatsapp
        size={32}
        className="leading-none transition-transform duration-300 group-hover:scale-110"
      />
    </a>
  );
}