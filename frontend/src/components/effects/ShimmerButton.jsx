// ShimmerButton — animated gradient shimmer pass on primary CTAs.

//
// Usage:
//   <ShimmerButton onClick={...} className="...">Get started</ShimmerButton>

import * as React from "react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

export default function ShimmerButton({
  shimmerColor = "#ffffff",
  shimmerSize = "0.05em",
  shimmerDuration = "3s",
  borderRadius = "24px",
  background = "linear-gradient(135deg, #ff9a9e 0%, #fecfef 50%, #ffdde1 100%)",
  className,
  children,
  ...props
}) {
  return (
    <button
      style={{
        "--spread": "90deg",
        "--shimmer-color": shimmerColor,
        "--radius": borderRadius,
        "--speed": shimmerDuration,
        "--cut": shimmerSize,
        "--bg": background,
      }}
      className={cn(
        "btn-primary",
        "group relative z-0 flex cursor-pointer items-center justify-center overflow-hidden whitespace-nowrap px-6 py-3",
        "[background:var(--bg)]",
        "[border-radius:var(--radius)]",
        "border-none",
        "shadow-[6px_6px_12px_rgba(0,0,0,0.08),-6px_-6px_12px_rgba(255,255,255,0.9)]",
        "transform-gpu transition-transform duration-300 ease-in-out active:translate-y-px",
        "text-gray-800 font-semibold",
        className,
      )}
      {...props}
    >
      <div
        className={cn(
          "-z-30 blur-[2px]",
          "absolute inset-0 overflow-visible [container-type:size]",
        )}
      >
        <div className="absolute inset-0 h-[100cqh] animate-shimmer-slide [aspect-ratio:1] [border-radius:0] [mask:none]">
          <div className="animate-spin-around absolute -inset-full w-auto rotate-0 [background:conic-gradient(from_calc(270deg-(var(--spread)*0.5)),transparent_0,var(--shimmer-color)_var(--spread),transparent_var(--spread))] [translate:0_0]" />
        </div>
      </div>
      <span className="relative z-10">{children}</span>
      <div
        className={cn(
          "insert-0 absolute h-full w-full",
          "rounded-3xl px-4 py-1.5 text-sm font-medium shadow-[inset_0_-8px_10px_#ffffff3f]",
          "transform-gpu transition-all duration-300 ease-in-out",
          "group-hover:shadow-[inset_0_-6px_10px_#ffffff5f]",
          "group-active:shadow-[inset_0_-10px_10px_#ffffff5f]",
        )}
      />
      <div
        className={cn(
          "absolute -z-20 [background:var(--bg)] [border-radius:var(--radius)] [inset:var(--cut)]",
        )}
      />
    </button>
  );
}