import Image from "next/image";
import { Reveal } from "@/components/Reveal";

type WorkflowStep = readonly [title: string, text: string];

type WorkflowShowcaseProps = {
  steps: readonly WorkflowStep[];
};

const stepMeta = [
  {
    tag: "Spec intake",
    src: "/assets/workflow/wf-consultation.jpg",
    alt: "Engineering consultation with cable drawings and connector samples",
  },
  {
    tag: "DFM review",
    src: "/assets/workflow/wf-design-review.jpg",
    alt: "Design review of cable assembly drawings with precision measurement tools",
  },
  {
    tag: "First article",
    src: "/assets/workflow/wf-prototyping.jpg",
    alt: "Prototype cable assembly with crimped pins and connectors on the workbench",
  },
  {
    tag: "Scale build",
    src: "/assets/workflow/wf-production.jpg",
    alt: "Technician building a multi-branch wire harness on a form board",
  },
  {
    tag: "Validation",
    src: "/assets/workflow/wf-testing.jpg",
    alt: "Electrical testing of panel wiring with a multimeter",
  },
  {
    tag: "Ship ready",
    src: "/assets/workflow/wf-delivery.jpg",
    alt: "Finished wire harnesses tagged and ready for shipment",
  },
] as const;

export function WorkflowShowcase({ steps }: WorkflowShowcaseProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {steps.map(([title, text], index) => {
        const meta = stepMeta[index];
        if (!meta) return null;

        return (
          <Reveal key={title} delay={index * 50}>
            <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface transition duration-300 hover:border-primary/40 hover:bg-surface-elevated">
              <div className="relative h-28 shrink-0 overflow-hidden sm:h-32">
                <Image
                  src={meta.src}
                  alt={meta.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/60 via-transparent to-transparent" />
                <span className="absolute left-2.5 top-2.5 inline-flex h-6 min-w-6 items-center justify-center rounded border border-border-strong/70 bg-background/80 px-1.5 font-mono text-[0.55rem] font-medium text-primary backdrop-blur-sm">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-1 p-3.5 sm:p-4">
                <p className="label-mono text-[0.55rem]! text-primary/80">
                  {meta.tag}
                </p>
                <h3 className="font-display text-base font-semibold leading-snug sm:text-[1.05rem]">
                  {title}
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground sm:text-[0.8rem]">
                  {text}
                </p>
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
