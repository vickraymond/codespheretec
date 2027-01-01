import "./globals.css";

export const metadata = {
  title: "Vick_codeSphere | Frontend Developer",
  description:
    "Vick_codeSphere builds clean, responsive web experiences with React and Next.js.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
