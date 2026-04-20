export const metadata = {
  title: "Devansh Arora - Full Stack Developer",
  description: "Portfolio of Devansh Arora",
};

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}