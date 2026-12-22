import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

export function MaskLine({ children, className = "" }: Props) {
  return (
    <span className={`mask-line ${className}`}>
      <span data-mask-inner className="mask-line-inner">
        {children}
      </span>
    </span>
  );
}
