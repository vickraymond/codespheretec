import "./globals.css";

export const metadata = {
  title: "Miracle | Personal Website",
  description:
    "The personal website of Miracle — sharing his journey across healthcare, technology, learning, and life.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
