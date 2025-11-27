import Image from "next/image";

type Employee = {
  fullName?: string;
  departmentName?: string;
  role?: string;
  location?: string;
  photoBase64?: string | null;
  email?: string;
};

async function getMerged(page = 1, limit = 10) {
  const res = await fetch(
    `${
      process.env.NEXT_PUBLIC_BASE_URL || ""
    }/api/employees?page=${page}&limit=${limit}`,
    { cache: "no-store" }
  );
  if (!res.ok) throw new Error("Failed to fetch employees");
  const data = await res.json();
  return data;
}

export default async function EmployeesPage({
  searchParams,
}: {
  searchParams?: { page?: string };
}) {
  const page = Number(searchParams?.page || 1);
  const { data } = await getMerged(page, 10);

  return (
    <div>
      <h1>Employees</h1>
      <table
        border={1}
        cellPadding={6}
        style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Department</th>
            <th>Role</th>
            <th>Location</th>
            <th>Photo</th>
          </tr>
        </thead>
        <tbody>
          {data.map((e: Employee, i: number) => (
            <tr key={e.email || i}>
              <td>{e.fullName ?? "—"}</td>
              <td>{e.departmentName ?? "—"}</td>
              <td>{e.role ?? "—"}</td>
              <td>{e.location ?? "—"}</td>
              <td>
                {e.photoBase64 ? (
                  <img src={e.photoBase64} alt="p" width={40} height={40} />
                ) : (
                  "—"
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: 12 }}>
        <a href={`/employees?page=${page - 1}`} style={{ marginRight: 12 }}>
          Prev
        </a>
        <a href={`/employees?page=${page + 1}`}>Next</a>
      </div>
    </div>
  );
}
