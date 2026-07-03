import Image from "next/image";

export function Logo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <Image
      src="/earth-svgrepo-com.svg"
      alt="Talera logo"
      width={24}
      height={24}
      className={className}
      style={{ filter: "brightness(0) saturate(100%) invert(68%) sepia(70%) saturate(1200%) hue-rotate(3deg)" }}
    />
  );
}
