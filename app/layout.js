import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "test — Next.js starter",
  description: "A small Next.js app deployed to GitHub Pages.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <Link className="brand" href="/">
            test
          </Link>
          <nav aria-label="Main navigation">
            <Link href="/">Home</Link>
            <Link href="/about/">About</Link>
          </nav>
        </header>
        {children}
        <footer className="site-footer">
          <p>Built with Next.js and published on GitHub Pages.</p>
        </footer>
      </body>
    </html>
  );
}
