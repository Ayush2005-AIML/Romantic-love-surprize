import type { Metadata, Viewport } from "next";
import { Fredoka, Dancing_Script, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cute",
  display: "swap",
});

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-script",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "A Special Surprise For You ❤️ | Our Love Story",
  description: "A little surprise straight from the heart. Click to see what's waiting for you...",
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>❤️</text></svg>",
  },
  openGraph: {
    title: "A Special Surprise For You ❤️",
    description: "A romantic interactive experience made with all my love.",
  },
};

export const viewport: Viewport = {
  themeColor: "#ff80bf",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fredoka.variable} ${dancingScript.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#ffb3d9] text-[#4a152f] font-sans selection:bg-pink-500/30 selection:text-[#881337] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

