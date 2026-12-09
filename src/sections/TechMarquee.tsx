import {
  BarChart3,
  Box,
  Brain,
  Cat,
  Code2,
  Container,
  CreditCard,
  Database,
  FlaskConical,
  GitBranch,
  KeyRound,
  Layers,
  Leaf,
  Map,
  Radio,
  Rocket,
  ScanLine,
  Server,
  ShieldCheck,
  Smartphone,
  Table2,
  Terminal,
  Triangle,
  Wind,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { marqueeRowA, marqueeRowB } from "../content/tech";
import type { MarqueeTech, TechIcon } from "../content/tech";

const ICONS: Record<TechIcon, LucideIcon> = {
  code: Code2,
  table: Table2,
  brain: Brain,
  layers: Layers,
  triangle: Triangle,
  leaf: Leaf,
  cat: Cat,
  rocket: Rocket,
  smartphone: Smartphone,
  database: Database,
  container: Container,
  workflow: Workflow,
  git: GitBranch,
  shield: ShieldCheck,
  radio: Radio,
  map: Map,
  test: FlaskConical,
  terminal: Terminal,
  server: Server,
  chart: BarChart3,
  key: KeyRound,
  credit: CreditCard,
  scan: ScanLine,
  wind: Wind,
};

/** Two rows of tech tiles moving in opposite directions as the page scrolls. */
export function TechMarquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const rowA = useRef<HTMLDivElement>(null);
  const rowB = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    let frame = 0;
    const update = () => {
      const section = sectionRef.current;
      if (!section) return;
      const top = section.getBoundingClientRect().top + window.scrollY;
      const offset = (window.scrollY - top + window.innerHeight) * 0.3;
      if (rowA.current) rowA.current.style.transform = `translate3d(${offset - 400}px,0,0)`;
      if (rowB.current) rowB.current.style.transform = `translate3d(${-(offset - 200)}px,0,0)`;
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduce]);

  return (
    <section
      ref={sectionRef}
      aria-label="Technologies"
      className="relative overflow-hidden pb-10 pt-20 sm:pt-28 md:pt-36"
    >
      <h2 className="sr-only">Technologies</h2>
      <div className="flex flex-col gap-3">
        <Row innerRef={rowA} items={marqueeRowA} />
        <Row innerRef={rowB} items={marqueeRowB} />
      </div>
      {/* edge fades */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-bg to-transparent sm:w-24" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-bg to-transparent sm:w-24" />
    </section>
  );
}

function Row({ items, innerRef }: { items: MarqueeTech[]; innerRef: React.RefObject<HTMLDivElement> }) {
  const tripled = [...items, ...items, ...items];
  return (
    <div ref={innerRef} className="flex w-max gap-3" style={{ willChange: "transform" }}>
      {tripled.map((item, i) => (
        <Tile key={`${item.name}-${i}`} item={item} hidden={i >= items.length} />
      ))}
    </div>
  );
}

function Tile({ item, hidden }: { item: MarqueeTech; hidden: boolean }) {
  const Icon = ICONS[item.icon] ?? Box;
  return (
    <div
      aria-hidden={hidden || undefined}
      className="card group relative flex h-[96px] w-[200px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl p-4 sm:h-[120px] sm:w-[260px] sm:p-5 md:h-[140px] md:w-[300px]"
    >
      <span
        aria-hidden
        className="absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-40 blur-2xl transition-opacity duration-500 group-hover:opacity-80"
        style={{ background: "radial-gradient(circle, var(--violet), transparent 70%)" }}
      />
      <Icon aria-hidden className="relative h-5 w-5 text-cyan sm:h-6 sm:w-6" strokeWidth={1.5} />
      <span className="relative text-xl font-semibold tracking-tight text-ink sm:text-2xl md:text-[1.7rem]">
        {item.name}
      </span>
    </div>
  );
}
