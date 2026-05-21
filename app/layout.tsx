import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FreelanceTax Scanner – Auto-Categorize Expenses for Tax Deductions",
  description: "Scan bank and credit card transactions, auto-categorize business expenses with IRS compliance confidence scores. Built for freelancers, designers, developers, and gig workers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9940cb4f-543e-423d-b3c1-fb461a239c25"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
