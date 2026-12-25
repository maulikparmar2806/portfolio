import Image from "next/image";

interface LogoProps {
  showWordmark?: boolean;
  size?: number;
  className?: string;
}

export default function Logo({
  showWordmark = true,
  size = 36,
  className = "",
}: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <Image
        src="/mp-logo-light.png?v=6"
        alt="MP Logo"
        width={size}
        height={size}
        priority
        unoptimized
        style={{ borderRadius: "17%" }}
        className="object-cover shrink-0"
      />
      {showWordmark && (
        <span className="text-xl font-extrabold tracking-tight text-white">
          MP<span className="text-primary">.</span>
        </span>
      )}
    </span>
  );
}
