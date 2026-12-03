import Image from "next/image";

export function CardoraLogo({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/images/cardora-logo.png"
      alt="Cardora - A Robinson Motor Company"
      width={2048}
      height={683}
      priority
      className={`h-[56px] w-auto  scale-160 select-none object-contain ${className}`}
    />
  );
}
