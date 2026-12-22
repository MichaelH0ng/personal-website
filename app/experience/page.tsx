import type { Metadata } from "next";
import Experience from "@/components/Experience";
import { monthIndex } from "@/lib/experience";

export const metadata: Metadata = { title: "Experience | Michael Hong" };

export default function ExperiencePage() {
  return <Experience today={monthIndex(new Date())} />;
}
