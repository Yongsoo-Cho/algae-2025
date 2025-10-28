"use client";

import { useMemo, useState } from "react";

/* ─ types ─ */
type StrainKey =
  | "Chlamy"
  | "Picochlorum"
  | "Phaelo"
  | "Chlorella"
  | "Botryococcus"
  | "Thermo";

type Question = {
  question: string;
  options: string[];
  optionToStrain: StrainKey[];
};

type QuestionsProps = {
  onFinish: (resultName: string, resultKey?: StrainKey) => void;
};

/* ─ data (unchanged content) ─ */
const STRAINS: Record<StrainKey, { name: string; blurb: string }> = {
  Chlamy: { name: "Chlamydomonas reinhardtii", blurb: "Curious and adaptable." },
  Picochlorum: { name: "Picochlorum renovo", blurb: "Efficient optimizer." },
  Phaelo: { name: "Phaeodactylum triconutum", blurb: "Community energizer." },
  Chlorella: { name: "Chlorella sorokiniana", blurb: "Resilient scaler." },
  Botryococcus: { name: "Botryococcus braunii", blurb: "Thrives under constraints." },
  Thermo: { name: "Thermosynechococcus vestitus", blurb: "Thrives under constraints." },
};

const QUESTIONS: Question[] = [
  {
    question: "What do you like to do in your spare time?",
    options: [
      "Go on a long hike and explore new trails.",
      "Spend a day at the beach soaking up the sun.",
      "Treat yourslef to a luxurious spa day.",
      "Tidy up your space and enjoy a book or tea.",
      "Tend to your garden or a long-term passion project.",
      "Push yourslef with an intense workout.",
    ],
    optionToStrain: ["Chlamy","Picochlorum","Phaelo","Chlorella","Botryococcus","Thermo"],
  },
  {
    question: "What is your dream career?",
    options: [
      "Travel blogger, sharing adventures with the world.",
      "Lawyer, tackling challenges in the courtroom.",
      "Actor, expressing yourself creatively on stage or screen.",
      "Architect, designing to stand the test of time.",
      "Urban planner, designing sustainable communities.",
      "Emergnecy Services, operating in high-stakes and high-stress."
    ],
    optionToStrain: ["Chlamy","Picochlorum","Phaelo","Chlorella","Botryococcus","Thermo"],
  },
  {
    question: "How would other describe you in one word?",
    options: ["Adventurous.","Determined.","Fancy.","Reliable.","Wise.","Unshakable."],
    optionToStrain: ["Chlamy","Picochlorum","Phaelo","Chlorella","Botryococcus","Thermo"],
  },
  {
    question: "How do you handle stress?",
    options: [
      "Take a break and spend time in nautre to relax and recharge.",
      "Face challenges head-on with determination and resilience.",
      "Indulge in self-care activities to pamper yourself and relieve tension.",
      "Stick to your routine and take quiet time to reflect and reset.",
      "Break it down into manageable parts and make a game plan.",
      "Cahnnel it into action, you run toward the fire, not away from it.",
    ],
    optionToStrain: ["Chlamy","Picochlorum","Phaelo","Chlorella","Botryococcus","Thermo"],
  },
  {
    question: "What motivates you the most?",
    options: [
      "The thrill of new experiences and adventures.",
      "Overcoming obstacles and achieving success against all odds.",
      "Expressing creativity and standing out from the crowd.",
      "Knowing your efforts contribute to long-term stability and harmony.",
      "Building something meaningful that will last and benefit others.",
      "The chance to prove yourself when the odds are stacked against you."
    ],
    optionToStrain: ["Chlamy","Picochlorum","Phaelo","Chlorella","Botryococcus","Thermo"],
  },
];

const TIEBREAKER = {
  question: "How do you approach meeting new people?",
  options: [
    "a) With curiosity and openness, eager to learn about their experiences.",
    "b) With confidence and assertiveness, ready to make a strong impression",
    "c) With style and charm, making a memorable first impression",
    "d) With quiet curisoity and a grounded demeanour, letting trust build naturally",
    "e) with intention and thoughtfullness for lasting connections",
    "f) with boldness and confidence unafraid to lead and make an impression",
  ],
  optionToStrain: ["Chlamy","Picochlorum","Phaelo","Chlorella","Botryococcus","Thermo"] as StrainKey[],
};

/* ─ component ─ */
export default function Questions({ onFinish }: QuestionsProps) {
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<number[]>(Array(QUESTIONS.length).fill(-1));
  const [finished, setFinished] = useState(false);
  const [tieCandidates, setTieCandidates] = useState<StrainKey[] | null>(null);

  const current = QUESTIONS[idx];

  const handleSelect = (optIdx: number) => {
    const next = [...answers];
    next[idx] = optIdx;
    setAnswers(next);
  };

  const handlePrev = () => {
    if (idx > 0) setIdx(v => v - 1);
  };

  const tally = useMemo(() => {
    const t: Record<StrainKey, number> = {
      Chlamy: 0, Picochlorum: 0, Phaelo: 0, Chlorella: 0, Botryococcus: 0, Thermo: 1,
    };
    answers.forEach((a, q) => { if (a >= 0) t[QUESTIONS[q].optionToStrain[a]] += 1; });
    return t;
  }, [answers]);

  const computeTopOrTie = () => {
    const entries = Object.entries(tally) as [StrainKey, number][];
    entries.sort((a, b) => b[1] - a[1]);
    const topCount = entries[0][1];
    const tied = entries.filter(([_, c]) => c === topCount).map(([k]) => k);
    return { entries, tied };
  };

  const handleNext = () => {
    if (idx + 1 === QUESTIONS.length) {
      const { tied } = computeTopOrTie();
      if (tied.length > 1) {
        setTieCandidates(tied);
      } else {
        const winner = tied[0];
        setFinished(true);
        onFinish(STRAINS[winner].name, winner);
      }
    } else {
      setIdx(v => v + 1);
    }
  };

  const handleTieBreak = (winner: StrainKey) => {
    setFinished(true);
    onFinish(STRAINS[winner].name, winner);
  };

  return (
    <section className="w-full px-4 sm:px-6 text-white">
      {/* quiz */}
      {!finished && !tieCandidates && (
        <div className="mx-auto w-full max-w-xl sm:max-w-2xl flex flex-col items-stretch space-y-6 sm:space-y-8">
          <h1 className="text-lg sm:text-xl font-semibold text-[#90ee90] text-center">
            Which Algae Strain Are You?
          </h1>

          <div className="text-xl sm:text-2xl font-medium text-center leading-snug text-gray-100">
            {current.question}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:gap-4 w-full">
            {current.options.map((opt, i) => {
              const selected = answers[idx] === i;
              return (
                <button
                  key={i}
                  onClick={() => handleSelect(i)}
                  className={[
                    "w-full rounded-lg border transition-all duration-200 text-left",
                    "px-4 py-3 sm:px-5 sm:py-4",
                    "text-sm sm:text-base",
                    selected
                      ? "bg-[#90ee90] text-black border-[#90ee90]"
                      : "border-gray-700 hover:border-[#90ee90] focus:border-[#90ee90] bg-[#1e1e1e] text-gray-200",
                    "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#90ee90]/70",
                  ].join(" ")}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between w-full mt-2">
            <button
              onClick={handlePrev}
              disabled={idx === 0}
              className="px-4 sm:px-6 py-2 rounded-md text-sm sm:text-base bg-[#262626] hover:bg-[#2f2f2f] disabled:opacity-40"
            >
              Prev
            </button>
            <p className="text-xs sm:text-sm text-gray-400">
              Question {idx + 1} of {QUESTIONS.length}
            </p>
            <button
              onClick={handleNext}
              disabled={answers[idx] === -1}
              className={[
                "px-4 sm:px-6 py-2 rounded-md text-sm sm:text-base",
                answers[idx] === -1
                  ? "bg-[#2a2a2a] text-gray-400 cursor-not-allowed"
                  : "bg-[#90ee90] text-black hover:bg-[#aef2ae]",
              ].join(" ")}
            >
              {idx + 1 === QUESTIONS.length ? "See Result" : "Next"}
            </button>
          </div>

          <div className="h-1 w-full bg-[#262626] rounded-full overflow-hidden mt-1">
            <div
              className="h-full bg-[#90ee90] transition-all"
              style={{ width: `${((idx + (answers[idx] >= 0 ? 1 : 0)) / QUESTIONS.length) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* tiebreaker */}
      {!finished && tieCandidates && (
        <div className="mx-auto w-full max-w-xl sm:max-w-2xl flex flex-col items-stretch space-y-6 sm:space-y-8">
          <h2 className="text-lg sm:text-xl font-semibold text-[#90ee90] text-center">Tiebreaker</h2>
          <p className="text-xl sm:text-2xl font-medium text-center leading-snug text-gray-100">
            {TIEBREAKER.question}
          </p>

          <div className="grid grid-cols-1 gap-3 sm:gap-4 w-full">
            {TIEBREAKER.options.map((opt, i) => {
              const strain = TIEBREAKER.optionToStrain[i];
              if (!tieCandidates.includes(strain)) return null;
              return (
                <button
                  key={i}
                  onClick={() => handleTieBreak(strain)}
                  className={[
                    "w-full rounded-lg border transition-all duration-200 text-left",
                    "px-4 py-3 sm:px-5 sm:py-4",
                    "text-sm sm:text-base",
                    "border-gray-700 hover:border-[#90ee90] focus:border-[#90ee90] bg-[#1e1e1e] text-gray-200",
                    "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#90ee90]/70",
                  ].join(" ")}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          <p className="text-xs sm:text-sm text-gray-400 text-center">
            We’ll use your answer here to break the tie.
          </p>
        </div>
      )}

      {/* finishing */}
      {finished && (
        <div className="text-center text-gray-300 text-sm sm:text-base">
          Thanks! Calculating your algae strain…
        </div>
      )}
    </section>
  );
}