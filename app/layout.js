import "./globals.css";

export const metadata = {
  title: "Time API Demo",
  description: "A Next.js app that gets the time from a Cloudflare Worker.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}