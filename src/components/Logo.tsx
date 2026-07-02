import { useId } from "react";

interface LogoProps {
  size?: number;
  className?: string;
}

export default function Logo({ size = 28, className = "" }: LogoProps) {
  const clipId = `medien-triangle-${useId()}`;

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <polygon points="6,4 96,50 6,96" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect x="0" y="0" width="34" height="100" fill="#00B5E2" />
        <rect x="34" y="0" width="33" height="100" fill="#E4002B" />
        <rect x="67" y="0" width="33" height="100" fill="#00AF66" />
      </g>
    </svg>
  );
}
