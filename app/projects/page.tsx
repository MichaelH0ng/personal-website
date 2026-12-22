import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Projects from "@/components/Projects";
import { showProjects } from "@/config/content";

export const metadata: Metadata = { title: "Projects | Michael Hong" };

export default function ProjectsPage() {
  // Local only for now, see `showProjects` in config/content.ts.
  if (!showProjects) notFound();
  return <Projects />;
}
