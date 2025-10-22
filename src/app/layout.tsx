export const metadata = {
  title: "Mini Shopping App",
  description: "Next.js + Node.js + MySQL CRUD",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Arial" }}>
        <nav
          style={{
            background: "#333",
            color: "white",
            padding: "10px 20px",
            display: "flex",
            gap: "20px",
          }}
        >
          <a href="/" style={{ color: "white" }}>
            Home
          </a>
          <a href="/products" style={{ color: "white" }}>
            Products
          </a>
        </nav>
        {children}
      </body>
    </html>
  );
}
