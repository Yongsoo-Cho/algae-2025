"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import FlipCard from "./FlipCard";
import { getCardPaths } from "@/lib/cardAssets";

type RevealAlgaeProps = {
  active: boolean;
  algaeStrain: string;
};

export default function RevealAlgae({ active, algaeStrain }: RevealAlgaeProps) {
  const cardWrapRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const el = cardWrapRef.current;
      if (!active || !el) return;

      gsap.fromTo(el, { y: 24, rotateY: 0 }, { y: 0, duration: 0.5, ease: "power3.out" });
      gsap
        .timeline({ delay: 0.6 })
        .to(el, { rotateY: 8, duration: 0.18, ease: "power1.out" })
        .to(el, { rotateY: -8, duration: 0.22, ease: "power1.inOut" })
        .to(el, { rotateY: 0, duration: 0.2, ease: "power1.out" });
    },
    { dependencies: [active, algaeStrain] }
  );

  const assets = getCardPaths(algaeStrain);

  return (
    <section className="w-full px-4 sm:px-6 text-white flex flex-col items-center">
      <div
        ref={cardWrapRef}
        className="
          will-change-transform
          w-full
          max-w-sm sm:max-w-md
          mx-auto
        "
        aria-live="polite"
        aria-label="Your algae result card. Tap to flip."
      >
        {/* Portrait container. aspect-ratio is width / height → 63/88 ≈ 0.716 (tall) */}
        <div className="aspect-[63/88]">
          <FlipCard
            title={algaeStrain || "Your Algae"}
            subtitle="Tap to flip"
            front={
              assets ? (
                <div className="relative h-full w-full">
                  <Image
                    src={assets.front}
                    alt={`Front of ${algaeStrain}`}
                    fill
                    priority
                    className="object-contain"  /* <-- no cropping */
                    sizes="(max-width: 640px) 90vw, 420px"
                  />
                </div>
              ) : (
                <FallbackFace label="Front" name={algaeStrain} />
              )
            }
            back={
              assets ? (
                <div className="relative h-full w-full">
                  <Image
                    src={assets.back}
                    alt={`Back of ${algaeStrain}`}
                    fill
                    className="object-contain"  /* <-- no cropping */
                    sizes="(max-width: 640px) 90vw, 420px"
                  />
                </div>
              ) : (
                <FallbackFace label="Back" name={algaeStrain} />
              )
            }
          />
        </div>

        <div className="mt-3 text-center text-xs sm:text-sm text-white/60 select-none">
          Tap to flip the card
        </div>
      </div>
    </section>
  );
}

function FallbackFace({ label, name }: { label: string; name: string }) {
  return (
    <div className="flex h-full w-full items-center justify-center p-6 text-center">
      <div>
        <div className="text-xs uppercase tracking-wider text-white/60">{label}</div>
        <div className="mt-2 text-lg font-semibold italic">{name || "Unknown strain"}</div>
        <p className="mt-2 text-white/70 text-sm">Card image missing. Check /public/cards.</p>
      </div>
    </div>
  );
}