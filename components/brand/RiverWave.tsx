import {
  markStroke,
  markWidth,
  type LogoSize,
} from "./tokens";

type RiverWaveProps = {
  size: LogoSize;
  color: string;
  className?: string;
};

/**
 * Internal: renders the river mark SVG with sized stroke + width.
 * Color is applied as inline `color` on the SVG and consumed via
 * `stroke="currentColor"`, so variants don't re-render the path.
 */
export function RiverWave({ size, color, className }: RiverWaveProps) {
  const width = markWidth[size];
  const height = width / 7;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 56 8"
      fill="none"
      stroke="currentColor"
      strokeWidth={markStroke[size]}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ color, overflow: "visible" }}
      className={className}
      aria-hidden="true"
    >
      <path d="M 0 4 Q 14 0, 28 4 T 56 4" />
    </svg>
  );
}
