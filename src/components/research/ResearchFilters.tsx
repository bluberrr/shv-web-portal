// components/research/ResearchFilters.tsx
"use client";

import type { Dispatch, SetStateAction } from "react";
import { Tabs, TabsList, TabsTrigger } from "../../components/ui/Tabs";

export type ResearchFilterValue = "all" | "agi" | "emotional" | "neuro" | "safety";

type ResearchFiltersProps = {
  value: ResearchFilterValue;
  onChange: Dispatch<SetStateAction<ResearchFilterValue>>;
};

export function ResearchFilters({ value, onChange }: ResearchFiltersProps) {
  return (
    <Tabs defaultValue={value} className="w-full">
      <TabsList>
        <TabsTrigger value="all" onClick={() => onChange("all")}>
          All
        </TabsTrigger>
        <TabsTrigger value="agi" onClick={() => onChange("agi")}>
          AGI & models
        </TabsTrigger>
        <TabsTrigger value="emotional" onClick={() => onChange("emotional")}>
          Emotional AI
        </TabsTrigger>
        <TabsTrigger value="neuro" onClick={() => onChange("neuro")}>
          Neuroscience
        </TabsTrigger>
        <TabsTrigger value="safety" onClick={() => onChange("safety")}>
          Safety & policy
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
}
