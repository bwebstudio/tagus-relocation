import {
  descriptorMarginTop,
  descriptorSize,
  textColor,
  wordmarkSize,
  type LogoSize,
  type LogoVariant,
} from "./tokens";

type LogoWordmarkProps = {
  size?: LogoSize;
  variant?: LogoVariant;
  className?: string;
};

export function LogoWordmark({
  size = "md",
  variant = "default",
  className,
}: LogoWordmarkProps) {
  return (
    <span
      role="img"
      aria-label="Tagus Relocation"
      className={className}
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "flex-start",
        color: textColor[variant],
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-serif)",
          fontWeight: 400,
          fontSize: wordmarkSize[size],
          lineHeight: 0.95,
          letterSpacing: 0,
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
    </span>
  );
}
