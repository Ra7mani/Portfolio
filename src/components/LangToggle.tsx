import { ui } from "../content/ui";
import { useLang } from "../lib/i18n";
import { cn } from "../lib/cn";

/** FR / EN segmented switch. */
export function LangToggle({ className }: { className?: string }) {
  const { lang, setLang, t } = useLang();
  return (
    <button
      type="button"
      onClick={() => setLang(lang === "en" ? "fr" : "en")}
      aria-label={t(ui.langToggle)}
      className={cn(
        "relative inline-flex h-8 items-center rounded-full border border-ink/25 p-0.5 text-[0.7rem] font-medium uppercase tracking-wider",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "absolute top-0.5 h-[calc(100%-4px)] w-[calc(50%-2px)] rounded-full transition-transform duration-300",
          lang === "fr" ? "translate-x-full" : "translate-x-0",
        )}
        style={{ background: "linear-gradient(120deg, var(--violet), #2F4FD9)" }}
      />
      <span className={cn("relative z-10 w-9 text-center transition-colors", lang === "en" ? "text-white" : "text-ink/60")}>
        EN
      </span>
      <span className={cn("relative z-10 w-9 text-center transition-colors", lang === "fr" ? "text-white" : "text-ink/60")}>
        FR
      </span>
    </button>
  );
}
