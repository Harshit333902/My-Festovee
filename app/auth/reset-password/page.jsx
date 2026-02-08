export const dynamic = "force-dynamic";

import { Suspense } from "react";
import ResetPasswordClient from "./ResetPasswordClient";

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="mt-32 text-center">Loading…</div>}>
      <ResetPasswordClient />
    </Suspense>
  );
}
