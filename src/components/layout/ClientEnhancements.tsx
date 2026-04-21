"use client";

import dynamic from "next/dynamic";

const CustomCursor = dynamic(() => import("@/components/ui/CustomCursor"), { ssr: false });
const SmoothScroll = dynamic(() => import("@/components/layout/SmoothScroll"), { ssr: false });

export default function ClientEnhancements() {
  return (
    <>
      <SmoothScroll />
      <CustomCursor />
    </>
  );
}
