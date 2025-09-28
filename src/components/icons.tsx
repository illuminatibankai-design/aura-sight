import type { SVGProps } from "react";

export function MandalaIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 2a10 10 0 1 0 10 10" />
      <path d="M12 22a10 10 0 0 0-9.56-9.98" />
      <path d="M2 12a10 10 0 0 1 .02-1.63" />
      <path d="M22 12a10 10 0 0 0-.02 1.63" />
      <path d="M12 2a10 10 0 0 1 9.98 9.56" />
      <path d="M12 22a10 10 0 0 1-9.98-9.56" />
      <path d="M2 12a10 10 0 0 0 1.63.02" />
      <path d="M22 12a10 10 0 0 1-1.63-.02" />
      <circle cx="12" cy="12" r="3" />
      <path d="m12 15 1.4 2.5" />
      <path d="m12 9-1.4-2.5" />
      <path d="m15 12 2.5-1.4" />
      <path d="m9 12-2.5 1.4" />
      <path d="m14.1 14.1 1.8 1.8" />
      <path d="m8.1 9.9-1.8-1.8" />
      <path d="m14.1 9.9 1.8-1.8" />
      <path d="m8.1 14.1-1.8 1.8" />
    </svg>
  );
}
