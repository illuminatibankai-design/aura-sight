"use client";

import { useState } from "react";
import type { AuraResultData, AuraFormData } from "@/lib/types";
import { getAuraAction } from "@/app/actions";

import AuraForm from "@/components/aura-form";
import AuraResult from "@/components/aura-result";
import SessionHistory from "@/components/session-history";
import { MandalaIcon } from "@/components/icons";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  const [currentResult, setCurrentResult] = useState<AuraResultData | null>(null);
  const [history, setHistory] = useState<AuraResultData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateAura = async (data: AuraFormData) => {
    setIsLoading(true);
    setError(null);
    setCurrentResult(null);

    try {
      const result = await getAuraAction(data);
      const newResultData: AuraResultData = {
        ...data,
        ...result,
        timestamp: new Date(),
      };
      setCurrentResult(newResultData);
      setHistory((prev) => [newResultData, ...prev]);
    } catch (e) {
      console.error(e);
      setError("Failed to generate your aura. The spiritual energies might be disturbed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectHistory = (result: AuraResultData) => {
    setCurrentResult(result);
  };

  return (
    <main className="container mx-auto p-4 md:p-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 xl:gap-12">
        <div className="lg:col-span-1 flex flex-col gap-8">
          <header className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <div className="flex items-center gap-3">
               <MandalaIcon className="h-10 w-10 text-primary" />
               <h1 className="text-4xl font-headline tracking-wider">AuraSight</h1>
            </div>
            <p className="text-muted-foreground mt-2">
              Peer into the energies that surround you.
            </p>
          </header>
          <AuraForm onSubmit={handleGenerateAura} isLoading={isLoading} />
          <Separator />
          <SessionHistory
            history={history}
            onSelect={handleSelectHistory}
            currentResultId={currentResult?.timestamp.toISOString()}
          />
        </div>

        <div className="lg:col-span-2">
          <AuraResult result={currentResult} isLoading={isLoading} error={error} />
        </div>
      </div>
    </main>
  );
}
