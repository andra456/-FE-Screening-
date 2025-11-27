import "./globals.css";

export const metadata = {
  title: "Frontend Assignment",
  description: "2-step wizard + employees list",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <main
          style={{ padding: 20, fontFamily: "Inter, system-ui, sans-serif" }}>
          {children}
        </main>
      </body>
    </html>
  );
}
