"use client"
import { Header } from "@/components";
import Footer from "@/components/layout/Footer";

export default function PagesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header />
      <main className="flex-grow font-sans bg-sky-100">{children}</main>
      <Footer />
    </>
  );
}
