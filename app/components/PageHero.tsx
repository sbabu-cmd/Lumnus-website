import Image from "next/image";
import type { ReactNode } from "react";

type Props = {
  title: string;
  image: string;
  children?: ReactNode;
  position?: string;
};

export function PageHero({ title, image, children, position = "50% 50%" }: Props) {
  return (
    <section className="relative isolate flex min-h-[clamp(20rem,48svh,36rem)] items-end">
      <Image src={image} alt="" fill priority sizes="100vw" style={{ objectPosition: position }} className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/65 to-background/25" />
      <div className="mx-auto w-full max-w-7xl px-6 pt-32 pb-9 sm:px-12 sm:pb-14">
        <h1 className="max-w-4xl text-[clamp(2.35rem,6vw,5.5rem)] leading-[1.04] tracking-[-0.05em] text-balance">{title}</h1>
        {children && <div className="mt-6 max-w-xl text-lg text-slate-100">{children}</div>}
      </div>
    </section>
  );
}
