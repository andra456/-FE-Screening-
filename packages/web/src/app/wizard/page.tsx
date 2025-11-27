"use client";

import React, { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Step1BasicInfo from "./components/Step1BasicInfo";
import Step2Details from "./components/Step2Details";
import { useFormStore } from "@/stores/formStore";

export default function WizardPage() {
  const params = useSearchParams();
  const qRole = (params.get("role") as "admin" | "ops") || "admin";
  const role = useFormStore((s) => s.role);
  const setRole = useFormStore((s) => s.setRole);

  useEffect(() => {
    if (qRole && qRole !== role) setRole(qRole);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [qRole]);

  return (
    <div className="wizard">
      <h1>Employee Wizard — role: {qRole}</h1>
      {qRole === "admin" && <Step1BasicInfo />}
      <Step2Details />
    </div>
  );
}
