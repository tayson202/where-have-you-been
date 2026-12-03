import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WHERE HAVE YOU BEEN?! — Case #404",
  description:
    "A very important investigation regarding your suspicious disappearance.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#F6F2EA] text-[#111111] selection:bg-[#FF3B1D] selection:text-white">
        {children}
      </body>
    </html>
  );
}
