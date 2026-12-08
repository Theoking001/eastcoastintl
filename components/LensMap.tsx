"use client";

import { useRouter } from "next/navigation";
import JourneyMap from "@/components/JourneyMap";
import { stages } from "@/lib/journey";

/** Theme lens map: clicking a stage opens the journey lightbox at that stage. */
export default function LensMap({ color, counts }: { color: string; counts: number[] }) {
  const router = useRouter();
  return <JourneyMap lens={{ color, counts }} onSelectStage={(i) => router.push(`/journeys?explore=1&stage=${stages[i].id}`)} />;
}
