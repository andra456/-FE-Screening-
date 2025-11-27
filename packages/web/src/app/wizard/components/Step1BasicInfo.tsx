"use client";

import React from "react";
import { useFormStore } from "@/stores/formStore";

export default function Step1BasicInfo() {
  const basic = useFormStore((s) => s.basicInfo);
  const setBasic = useFormStore((s) => s.setBasicInfo);

  return (
    <section style={{ marginBottom: 20 }}>
      <h2>Step 1 — Basic Info (Admin)</h2>
      <label>
        Full Name
        <input
          value={basic.fullName || ""}
          onChange={(e) => setBasic({ fullName: e.target.value })}
        />
      </label>
      <br />
      <label>
        Notes
        <textarea
          value={basic.notes || ""}
          onChange={(e) => setBasic({ notes: e.target.value })}
        />
      </label>
    </section>
  );
}
