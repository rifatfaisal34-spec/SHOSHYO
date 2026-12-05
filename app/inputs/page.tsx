import { Suspense } from "react";
import { FarmInputsView } from "@/components/FarmInputsView";

export default function FarmInputsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF9F6]" />}>
      <FarmInputsView />
    </Suspense>
  );
}
