import type * as React from "react";
import { cn } from "./utils";

export type CatMascotName = "daisy" | "glam" | "shark" | "tuxedo" | "winking" | "curious" | "boss";

const CAT_SPECS: Record<
  CatMascotName,
  { src: string; width: number; height: number; ledge: number; widthCss: string }
> = {
  daisy: {
    src: "/assets/cats/cat-daisy.webp",
    width: 380,
    height: 335,
    ledge: 0.995,
    widthCss: "clamp(6.8rem, 10vw, 8.6rem)",
  },
  glam: {
    src: "/assets/cats/cat-glam.webp",
    width: 280,
    height: 380,
    ledge: 0.975,
    widthCss: "clamp(5.2rem, 7.6vw, 6.6rem)",
  },
  shark: {
    src: "/assets/cats/cat-shark.webp",
    width: 333,
    height: 380,
    ledge: 0.9467,
    widthCss: "clamp(5.8rem, 8.5vw, 7.2rem)",
  },
  tuxedo: {
    src: "/assets/cats/cat-tuxedo.webp",
    width: 293,
    height: 380,
    ledge: 0.97,
    widthCss: "clamp(5.8rem, 8.4vw, 7.2rem)",
  },
  winking: {
    src: "/assets/cats/cat-winking.webp",
    width: 380,
    height: 369,
    ledge: 0.995,
    widthCss: "clamp(6.2rem, 9vw, 7.6rem)",
  },
  curious: {
    src: "/assets/cats/cat-curious.webp",
    width: 380,
    height: 315,
    ledge: 0.9374,
    widthCss: "clamp(6.8rem, 9.8vw, 8.4rem)",
  },
  boss: {
    src: "/assets/cats/cat-boss.webp",
    width: 400,
    height: 402,
    ledge: 0.9281,
    widthCss: "clamp(6.6rem, 9.6vw, 8.2rem)",
  },
};

export function PerchedCat({ name, className }: { name: CatMascotName; className?: string }) {
  const spec = CAT_SPECS[name];
  const style = {
    "--cat-w": spec.widthCss,
    "--cat-ledge": String(spec.ledge),
  } as React.CSSProperties;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={spec.src}
      width={spec.width}
      height={spec.height}
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      style={style}
      className={cn("panel-cat", className)}
    />
  );
}
