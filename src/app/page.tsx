"use client";

import Preloader from "@/components/Preloader";
import Questions from "@/components/Questions";
import RevealAlgae from "@/components/RevealAlgae";
import { useState } from "react";

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [finished, setFinished] = useState(false);
  const [resultName, setResultName] = useState<string>("");

  return (
    <>
      {!isLoaded && <Preloader onDone={() => setIsLoaded(true)} />}

      <main className="bg-[#171717] h-[100dvh] w-[100dvw] relative flex flex-col space-y-6 items-center justify-center p-10">
        {!finished && (
          <Questions
            onFinish={(name) => {
              setResultName(name);
              setFinished(true);
            }}
          />
        )}

        {finished && resultName && (
          <RevealAlgae active={finished} algaeStrain={resultName} />
        )}
      </main>
    </>
  );
}
