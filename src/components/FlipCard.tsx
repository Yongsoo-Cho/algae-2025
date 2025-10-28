"use client";

import { ReactNode, useState } from "react";

export default function FlipCard({
  front,
  back,
  title,
  subtitle,
}: {
  front: ReactNode;
  back: ReactNode;
  title?: string;
  subtitle?: string;
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      role="button"
      aria-label={title || "Card"}
      title={subtitle}
      onClick={() => setFlipped((f) => !f)}
      className="
        relative w-full h-full
        [perspective:1200px]
        select-none
      "
    >
      <div
        className={`
          relative w-full h-full
          [transform-style:preserve-3d]
          transition-transform duration-500 ease-out
          ${flipped ? "[transform:rotateY(180deg)]" : ""}
        `}
      >
        {/* FRONT */}
        <div
          className="
            absolute inset-0
            [backface-visibility:hidden]
            rounded-xl shadow-2xl
            overflow-hidden
            bg-black
          "
        >
          {front}
        </div>

        {/* BACK */}
        <div
          className="
            absolute inset-0
            [backface-visibility:hidden]
            [transform:rotateY(180deg)]
            rounded-xl shadow-2xl
            overflow-hidden
            bg-black
          "
        >
          {back}
        </div>
      </div>
    </div>
  );
}