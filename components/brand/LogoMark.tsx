import { markColor, type LogoSize, type LogoVariant } from "./tokens";
import { RiverWave } from "./RiverWave";

type LogoMarkProps = {
  size?: LogoSize;
  variant?: LogoVariant;
  className?: string;
};

export function LogoMark({
  size = "md",
  variant = "default",
  className,
}: LogoMarkProps) {
  return (
    <span
      role="img"
      aria-label="Tagus Relocation logomark"
      className={className}
      style={{ display: "inline-flex" }}
    >
      <RiverWave size={size} color={markColor[variant]} />
    </span>
  );
}
