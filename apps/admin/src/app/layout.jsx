import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/ThemeProvider";
import { StoreProvider } from "@/store/StoreProvider";

const inter = Inter({
    variable: "--font-inter",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata = {
    title: "MUGHL | Admin Panel",
    description: "MUGHL Premium Restaurant & Reservations Management Console",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" suppressHydrationWarning>
          <body className={`${inter.variable} ${geistMono.variable} antialiased font-sans`}>
            <StoreProvider>
              <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
                {children}
                <Toaster position="bottom-right" closeButton/>
              </ThemeProvider>
            </StoreProvider>
          </body>
        </html>
    );
}

