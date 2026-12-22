import Image from "next/image";

/** Decorative record player rendered in Blender: the disc spins, the tonearm and light sheen stay still. */
export default function RecordDeck({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <div className="relative aspect-square w-full">
        <Image src="/showcase/record.png" alt="" fill sizes="208px" className="animate-[spin_8s_linear_infinite] motion-reduce:animate-none" />
        <div className="absolute inset-[10%] rounded-full bg-[conic-gradient(from_20deg,transparent,rgb(255_255_255/0.09),transparent_25%,transparent_50%,rgb(255_255_255/0.09),transparent_75%)]" />
        <Image src="/showcase/tonearm.png" alt="" fill sizes="208px" />
      </div>
    </div>
  );
}
