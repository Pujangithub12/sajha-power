import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { cookies } from "next/headers";
import { ADMIN_SESSION_COOKIE, isValidSessionToken } from "@/lib/adminAuth";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
});

export const metadata: Metadata = {
  title: "Sajha Power Company Limited",
  description:
    "Sajha Power Company Limited is Nepal's premier hydro power and energy infrastructure developer, delivering sustainable electricity solutions through engineering excellence.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const isAdmin = isValidSessionToken(cookieStore.get(ADMIN_SESSION_COOKIE)?.value);

  return (
    <html lang="en" className={`${roboto.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <Navbar isAdmin={isAdmin} />
        <main className="flex-1">{children}</main>
        <Footer/>
      </body>
    </html>
  );
}
