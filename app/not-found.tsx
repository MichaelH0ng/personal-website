import type { Metadata } from "next";
import Link from "next/link";
import GlassCard from "@/components/GlassCard";
import { primaryBtn, secondaryBtn } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found | Michael Hong" };

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[90rem] px-6 pb-24 pt-10 sm:px-10 lg:px-16 lg:pt-14">
      <GlassCard className="px-6 py-8 sm:px-8 lg:px-10 lg:py-10">
        <h1 className="text-display font-bold leading-[1] tracking-tight text-ink [overflow-wrap:break-word]">Page not found</h1>
        <p className="mt-5 max-w-[48ch] text-lead leading-snug text-muted">
          This page doesn&apos;t exist or has moved.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className={primaryBtn}>Go home</Link>
          <Link href="/experience" className={secondaryBtn}>See my experience</Link>
        </div>
      </GlassCard>
    </div>
  );
}
