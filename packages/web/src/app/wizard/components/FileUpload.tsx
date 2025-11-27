"use client";
import React, { useRef } from "react";
import { fileToBase64 } from "shared";

export default function FileUpload({
  onFile,
  preview,
}: {
  onFile: (b64: string) => void;
  preview?: string | null;
}) {
  const inp = useRef<HTMLInputElement | null>(null);

  async function handle(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    const b64 = await fileToBase64(f);
    onFile(b64);
  }

  return (
    <div>
      <label>
        Photo
        <input ref={inp} type="file" accept="image/*" onChange={handle} />
      </label>
      <div style={{ marginTop: 8 }}>
        {preview ? (
          <img src={preview} width={80} height={80} alt="preview" />
        ) : (
          <div>No photo</div>
        )}
      </div>
    </div>
  );
}
