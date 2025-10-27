import "./globals.css";
import React from "react";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Munawar Sultana Business",
  description: "Professional colorful business website by Munawar Sultana",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        <NavBar />
        <main className="-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
