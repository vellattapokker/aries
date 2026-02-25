import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Aries Webs - Where Creativity Meets Horizon",
    description: "Premium scrollytelling website for Aries Webs software development company.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className="antialiased">
                {children}
            </body>
        </html>
    );
}
