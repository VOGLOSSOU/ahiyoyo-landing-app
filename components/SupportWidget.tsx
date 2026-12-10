import { whatsappUrl } from "@/lib/contact";

// Floating customer-service button: opens a WhatsApp chat with Ahiyoyo.
export default function SupportWidget() {
  return (
    <a
      href={whatsappUrl("Bonjour Ahiyoyo, j’ai une question.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Écrire au service client Ahiyoyo sur WhatsApp"
      className="group fixed bottom-5 right-5 md:bottom-6 md:right-6 z-40 flex items-center gap-3"
    >
      <span className="hidden md:block pointer-events-none rounded-full bg-navy text-white text-xs font-semibold px-4 py-2 shadow-lg opacity-0 translate-x-2 transition duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0">
        Nous vous écoutons
      </span>
      <span className="support-fab relative w-14 h-14 rounded-full bg-amber text-[#111827] flex items-center justify-center ring-4 ring-paper shadow-xl shadow-black/20 transition-transform group-hover:-translate-y-0.5">
        <i className="fa-solid fa-headset text-xl" aria-hidden="true" />
      </span>
    </a>
  );
}
