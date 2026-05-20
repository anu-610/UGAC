import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import Image from "next/image";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "UG Academic Council | IIT Mandi",
  description: "Academic Council website for UG students at IIT Mandi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="site-shell min-h-screen">
          <header className="border-b border-slate-200 bg-white/95 backdrop-blur">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
              <Link href="/" className="flex items-center gap-3">
                <Image
                  src="/iit-mandi-logo.jpg"
                  alt="IIT Mandi logo"
                  width={44}
                  height={44}
                  className="h-11 w-11 rounded-md object-cover"
                />
                <div>
                  <p className="text-sm font-semibold text-slate-900">UG Academic Council</p>
                  <p className="text-xs text-slate-600">IIT Mandi</p>
                </div>
              </Link>
              <nav>
                <ul className="flex flex-wrap items-center gap-2 text-sm">
                  <li><Link className="nav-link" href="/history">History</Link></li>
                  <li><Link className="nav-link" href="/curriculum">Curriculum</Link></li>
                  <li><Link className="nav-link" href="/team">Team</Link></li>
                  <li><Link className="nav-link" href="/opportunities">Opportunities</Link></li>
                  <li><Link className="nav-link" href="/flowcharts">Flowcharts</Link></li>
                  <li><Link className="nav-link" href="/login">Login</Link></li>
                </ul>
              </nav>
            </div>
          </header>
          <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">{children}</main>
        </div>
      </body>
    </html>
  );
}
