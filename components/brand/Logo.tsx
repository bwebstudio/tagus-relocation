import {
  descriptorMarginTop,
  descriptorSize,
  markColor,
  textColor,
  wordmarkMarginTop,
  wordmarkSize,
  type LogoSize,
  type LogoVariant,
} from "./tokens";
import { RiverWave } from "./RiverWave";

type LogoProps = {
  size?: LogoSize;
  variant?: LogoVariant;
  className?: string;
};

export function Logo({
  size = "md",
  variant = "default",
  className,
}: LogoProps) {
  const text = textColor[variant];
  const mark = markColor[variant];

  return (
    <div
      role="img"
      aria-label="Tagus Relocation"
      className={className}
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "flex-start",
        color: text,
      }}
    >
      <RiverWave size={size} color={mark} />

      <span
        style={{
          fontFamily: "var(--font-serif)",
          fontWeight: 400,
          fontSize: wordmarkSize[size],
          lineHeight: 0.95,
          letterSpacing: 0,
          marginTop: wordmarkMarginTop[size],
        }}
      >
        Tagus
      </span>

      <span
        style={{
          fontFamily: "var(--font-sans)",
          fontWeight: 400,
          fontSize: descriptorSize[size],
          letterSpacing: "0.42em",
          textTransform: "uppercase",
          marginTop: descriptorMarginTop[size],
        }}
      >
        Relocation Co.
      </span>
    </div>
  );
}
