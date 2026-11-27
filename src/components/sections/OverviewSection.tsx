import { ArrowLeft, Compass } from "lucide-react";
import { motion } from "motion/react";
import { principleOrder, principles } from "../../data/principles";
import { useSection } from "../section/SectionContext";

export function OverviewSection() {
  const { mode, goToChapter } = useSection();
  const slide = mode !== "explore";

  return (
    <div
      className={`@container flex flex-col gap-5 ${slide ? "h-full justify-center" : ""}`}
    >
      <ul
        dir="ltr"
        className={`m-0 grid list-none gap-3 p-0 ${slide ? "grid-cols-5" : "grid-cols-1 @md:grid-cols-2 @3xl:grid-cols-5"}`}
      >
        {principleOrder.map((id, i) => {
          const p = principles[id];
          return (
            <motion.li
              key={id}
              dir="rtl"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.1 + i * 0.1,
                duration: 0.7,
                ease: [0.25, 0.8, 0.25, 1],
              }}
            >
              <button
                type="button"
                onClick={() => mode !== "preview" && goToChapter(id)}
                className="group flex h-full w-full flex-col rounded-[var(--radius-card)] border border-ink-600 bg-ink-800/60 p-5 text-start transition-colors hover:border-cyan/40 hover:bg-ink-750"
                aria-label={`رفتن به فصل ${p.fa}`}
              >
                <span
                  dir="ltr"
                  className={`block text-left leading-none font-black text-cyan ${slide ? "text-[96px]" : "text-[64px]"}`}
                >
                  {p.letter}
                </span>
                <span
                  dir="ltr"
                  className="mt-3 block text-left text-[13px] leading-snug text-muted"
                >
                  {p.en}
                </span>
                <span className="mt-2 block text-[17px] font-bold text-fg">
                  {p.fa}
                </span>
                <span className="mt-2 block flex-1 text-[14px] leading-7 text-fg-soft">
                  {p.tagline}
                </span>
                <span className="mt-4 flex items-center gap-1 text-[13px] text-cyan opacity-70 transition-opacity group-hover:opacity-100">
                  فصل {["۱", "۲", "۳", "۴", "۵"][i]}
                  <ArrowLeft
                    className="size-3.5 transition-transform group-hover:-translate-x-0.5"
                    aria-hidden
                  />
                </span>
              </button>
            </motion.li>
          );
        })}
      </ul>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.75, duration: 0.6 }}
        className="flex items-start gap-3 rounded-[var(--radius-card)] border border-violet/30 bg-violet/[0.06] px-5 py-4"
      >
        <Compass className="mt-1 size-5 shrink-0 text-violet" aria-hidden />
        <p className="m-0 text-[15.5px] leading-[1.95] text-fg-soft">
          <span className="font-bold text-fg">این ها اصول راهنما هستند. </span>
          این پنج اصل کمک میکنند وقتی کد رشد میکند، تغییر دادنش آسان بماند. قرار
          نیست هر برنامه کوچکی همه آن ها را مو به مو رعایت کند؛ آن ها را جایی به
          کار میبریم که تغییر واقعی در راه است.
        </p>
      </motion.div>
    </div>
  );
}
