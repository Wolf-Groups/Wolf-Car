import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** The dark panel a page opens with: what it is about on one side, a photo (or the van) on the other. */
export function PageBanner({
  label,
  title,
  body,
  image,
  photo,
  alt,
  children,
}: {
  label: string;
  title: string;
  body: string;
  image: string;
  /** a photo fills its half; a cut-out (the van) stands in it */
  photo: boolean;
  alt: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative mb-8 grid overflow-hidden rounded-[var(--radius-brand-lg)] bg-charcoal text-white md:grid-cols-[1fr_42%]">
      <div className="relative z-10 p-5 md:p-9">
        <p className="text-sm font-bold text-[#FF9A62]">{label}</p>
        <h1 className="mt-1.5 text-[clamp(26px,5vw,40px)] leading-[1.25] font-extrabold text-balance">{title}</h1>
        <p className="mt-3 max-w-[560px] text-[16px] leading-relaxed text-white/80">{body}</p>
        {children && <div className="mt-5">{children}</div>}
      </div>
      <div className={cn("relative md:h-full md:min-h-[260px]", photo ? "h-[190px]" : "h-[120px]")}>
        <Image
          src={image}
          alt={alt}
          fill
          preload
          sizes="(min-width:768px) 480px, 100vw"
          className={photo ? "object-cover" : "object-contain object-bottom px-6 pb-4 md:object-center md:py-6"}
        />
      </div>
    </section>
  );
}
