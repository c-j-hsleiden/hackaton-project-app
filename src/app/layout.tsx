import type { Metadata } from "next";
import "./globals.css";
import NavbarComponent from "@/components/navbar";

export const metadata: Metadata = {
  title: "Hackaton project webapp",
  description:
    "A web application for our hackathon project. It shows various features and functionalities for clients.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-transparent text-slate-50 antialiased">
        <NavbarComponent />
        {children}
      </body>
    </html>
  );
}
