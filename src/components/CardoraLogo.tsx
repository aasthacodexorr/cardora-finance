import Image from "next/image";

export function CardoraLogo({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/images/cardora-logo.png"
      alt="Cardora - A Robinson Motor Company"
      width={600}
      height={250}
      priority
      className={`h-[56px] w-auto select-none object-contain ${className}`}
    />
  );
}
