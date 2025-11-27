"use client";

import React, { useEffect, useState } from "react";
import { useFormStore } from "@/stores/formStore";
import Autocomplete from "@/components/UI/Autocomplete";
import FileUpload from "./FileUpload";
import { makeEmployeeId } from "shared";
import { fileToBase64 } from "shared";

export default function Step2Details() {
  const role = useFormStore((s) => s.role);
  const basic = useFormStore((s) => s.basicInfo);
  const details = useFormStore((s) => s.details);
  const setBasic = useFormStore((s) => s.setBasicInfo);
  const setDetails = useFormStore((s) => s.setDetails);

  const [submitting, setSubmitting] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);

  // compute EmployeeId if departmentName present
  useEffect(() => {
    async function gen() {
      const dept = basic.departmentName;
      if (dept && basic.employeeId === "") {
        // rough approach: fetch count from basicInfo for that department
        try {
          const res = await fetch(
            `http://localhost:4001/basicInfo?departmentName=${encodeURIComponent(
              dept
            )}`
          );
          const arr = await res.json();
          const id = makeEmployeeId(dept, Array.isArray(arr) ? arr.length : 0);
          setBasic({ employeeId: id });
        } catch {
          // ignore
        }
      }
    }
    gen();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [basic.departmentName]);

  async function handleSubmit() {
    setSubmitting(true);
    setLogs([]);
    try {
      setLogs((l) => [...l, "Submitting basicInfo…"]);
      // POST to json-server 4001
      await fetch("http://localhost:4001/basicInfo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...basic, createdAt: new Date().toISOString() }),
      });
      // simulate 3s delay
      await new Promise((r) => setTimeout(r, 3000));
      setLogs((l) => [...l, " basicInfo saved!"]);

      setLogs((l) => [...l, "Submitting details…"]);
      const detailsPayload = {
        email:
          basic.email ||
          `${
            basic.fullName?.replace(/\s+/g, ".").toLowerCase() || "noemail"
          }@example.com`,
        role: (details.role as any) || "Engineer",
        location: details.location || null,
        employmentType: details.employmentType || null,
        notes: basic.notes || "",
        photoBase64: basic.photoBase64 || null,
        employeeId: basic.employeeId || null,
      };
      await fetch("http://localhost:4002/details", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(detailsPayload),
      });
      await new Promise((r) => setTimeout(r, 3000));
      setLogs((l) => [...l, "details saved!"]);
      setLogs((l) => [...l, "All data processed successfully!"]);

      // redirect to employees page
      window.location.href = "/employees";
    } catch (err) {
      setLogs((l) => [...l, ` Submit failed: ${String(err)}`]);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section>
      <h2>Step 2 — Details (Admin & Ops)</h2>

      <label>
        Full Name (read-only)
        <input value={basic.fullName || ""} readOnly />
      </label>
      <br />

      <label>
        Email
        <input
          value={basic.email || ""}
          onChange={(e) => setBasic({ email: e.target.value })}
        />
      </label>
      <br />

      <label>
        Department (autocomplete)
        <Autocomplete
          fetchUrl="/api/departments"
          onSelect={(item) =>
            setBasic({ departmentId: item.id, departmentName: item.name })
          }
        />
      </label>
      <br />

      <label>
        Role
        <select
          value={details.role || ""}
          onChange={(e) => setDetails({ role: e.target.value as any })}>
          <option value="">Select</option>
          <option>Ops</option>
          <option>Admin</option>
          <option>Engineer</option>
          <option>Finance</option>
        </select>
      </label>
      <br />

      <label>
        Employee ID
        <input value={basic.employeeId || ""} readOnly />
      </label>
      <br />

      <FileUpload
        onFile={(b64) => setBasic({ photoBase64: b64 })}
        preview={basic.photoBase64 || null}
      />

      <button disabled={submitting} onClick={handleSubmit}>
        Submit
      </button>

      <div style={{ marginTop: 12 }}>
        <h3>Logs</h3>
        <div style={{ whiteSpace: "pre-wrap" }}>{logs.join("\n")}</div>
      </div>
    </section>
  );
}
