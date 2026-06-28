import { whatsappLink } from "@/data/site";

type Props = {
  message?: string;
  label?: string;
  variant?: "floating" | "inline" | "hero";
  className?: string;
};

export function WhatsAppButton({
  message = "Hola Química VM, quería consultar por sus productos.",
  label = "Consultar por WhatsApp",
  variant = "inline",
  className = "",
}: Props) {
  const base =
    "inline-flex items-center justify-center gap-2 font-medium transition-all duration-200";

  const variants = {
    inline:
      "rounded-full px-5 py-2.5 text-sm bg-[var(--color-whatsapp)] text-white hover:opacity-90 shadow-[var(--shadow-soft)]",
    hero:
      "rounded-full px-7 py-3.5 text-base bg-[var(--color-whatsapp)] text-white hover:translate-y-[-1px] hover:shadow-[var(--shadow-card)] shadow-[var(--shadow-soft)]",
    floating:
      "fixed bottom-5 right-5 z-50 h-14 w-14 rounded-full bg-[var(--color-whatsapp)] text-white shadow-[var(--shadow-card)] hover:scale-105",
  } as const;

  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`${base} ${variants[variant]} ${className}`}
    >
      <WhatsAppIcon className={variant === "floating" ? "h-7 w-7" : "h-5 w-5"} />
      {variant !== "floating" && <span>{label}</span>}
    </a>
  );
}

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 018.413 3.488 11.82 11.82 0 013.48 8.414c-.003 6.554-5.338 11.89-11.893 11.89a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.149-.173.198-.297.298-.495.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.371-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z" />
    </svg>
  );
}
