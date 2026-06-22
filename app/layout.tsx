import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SyncUser from "@/components/SyncUser";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "EcoTrack AI — Track Your Impact. Save The Planet.",
  description:
    "Understand how your daily choices affect the environment and discover smarter sustainable alternatives.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      appearance={{
        variables: {
          colorPrimary: "#9FC131",
          colorBackground: "#0E1A13",
          colorText: "#EDF2E9",
          colorInputBackground: "#1C2B20",
          colorInputText: "#EDF2E9",
        },
        elements: {
          // Popover card
          userButtonPopoverCard: "bg-[#1C2B20] border border-[#9FC131]/20 shadow-xl",
          // User name & email
          userPreviewMainIdentifier: "!text-[#EDF2E9]",
          userPreviewSecondaryIdentifier: "!text-[#9FC131]/70",
          // Action buttons (Manage account, Sign out)
          userButtonPopoverActionButton: "!text-[#EDF2E9] hover:!bg-white/10",
          userButtonPopoverActionButtonText: "!text-[#EDF2E9]",
          userButtonPopoverActionButtonIcon: "!text-[#EDF2E9]",
          // Footer "Secured by Clerk"
          userButtonPopoverFooter: "!text-[#EDF2E9]/40 border-t border-white/10",
          // Sign in / Sign up form fixes
          formFieldLabel: "!text-[#EDF2E9]",
          formFieldInput: "!bg-[#1C2B20] !text-[#EDF2E9] !border-[#9FC131]/20",
          headerTitle: "!text-[#EDF2E9]",
          headerSubtitle: "!text-[#EDF2E9]/70",
          socialButtonsBlockButton: "!border-[#9FC131]/20 !text-[#EDF2E9]",
          dividerLine: "!bg-[#9FC131]/20",
          dividerText: "!text-[#EDF2E9]/50",
          formButtonPrimary: "!bg-[#9FC131] !text-[#0E1A13]",
          footerActionLink: "!text-[#9FC131]",
          footerActionText: "!text-[#EDF2E9]/60",
          identityPreviewText: "!text-[#EDF2E9]",
          formFieldSuccessText: "!text-[#9FC131]",
          otpCodeFieldInput: "!bg-[#1C2B20] !text-[#EDF2E9]",
        },
      }}
    >
      <html lang="en" className={`${fraunces.variable} ${inter.variable} ${mono.variable}`}>
        <body className="font-body antialiased bg-canopy min-h-screen flex flex-col">
          <SyncUser />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: "#1C2B20",
                color: "#EDF2E9",
                border: "1px solid rgba(159,193,49,0.2)",
              },
              success: { iconTheme: { primary: "#9FC131", secondary: "#0E1A13" } },
            }}
          />
        </body>
      </html>
    </ClerkProvider>
  );
}