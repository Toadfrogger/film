
import "./globals.css";

export const metadata = {
  title: "CineLog — Your Little Film Diary",
  description: "Track, discover and collect your favourite films.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
