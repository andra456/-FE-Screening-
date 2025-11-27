export function deptCodeFromName(deptName: string) {
  if (!deptName) return "UNK";
  const words = deptName.trim().split(/\s+/);
  if (words.length === 1)
    return words[0].slice(0, 3).toUpperCase().padEnd(3, "X");
  if (words.length >= 3)
    return (words[0][0] + words[1][0] + words[2][0]).toUpperCase();
  return words.join("").slice(0, 3).toUpperCase();
}

export function makeEmployeeId(deptName: string, existingCount: number) {
  const code = deptCodeFromName(deptName);
  const seq = String(existingCount + 1).padStart(3, "0");
  return `${code}-${seq}`;
}

export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
