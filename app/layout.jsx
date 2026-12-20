
import "./globals.css";

export const metadata = {
  title: "FORMA | Interior Design Studio",
  description:
    "Transform your spaces with elegant and modern interior design by FORMA.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
