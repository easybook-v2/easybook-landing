import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  id?: string;
  align?: "left" | "center";
};

export const SectionHeading = ({ eyebrow, title, description, id, align = "center" }: Props) => (
  <Reveal className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
    <p className="text-sm font-semibold tracking-widest text-brand-deep">{eyebrow}</p>
    <h2 id={id} className="font-hsjandari mt-3 text-3xl leading-tight sm:text-4xl md:text-5xl">
      {title}
    </h2>
    {description && (
      <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">{description}</p>
    )}
  </Reveal>
);
