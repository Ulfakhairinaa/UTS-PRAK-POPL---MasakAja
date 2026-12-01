"use client";

import { useActionState } from "react";
import ReviewDetail from "@/components/ReviewDetail";

const rupiah = (n) => "Rp" + n.toLocaleString("id-ID");

export default function ReviewDetailContainer({ recipe, approveAction, rejectAction }) {
  const [state, formAction, pending] = useActionState(rejectAction, {});

  const bahan = recipe.bahan.map((b) => ({ ...b, harga: rupiah(b.harga) }));

  return (
    <ReviewDetail
      recipe={{ ...recipe, bahan }}
      approveAction={approveAction}
      rejectAction={formAction}
      error={state?.error}
      reason={state?.reason}
      pending={pending}
    />
  );
}