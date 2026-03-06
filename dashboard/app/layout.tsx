import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "OCR Intelligence Dashboard",
    description: "Next-gen Unstructured Document Extraction",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="dark">
            <body className="antialiased selection:bg-blue-600/30">
                {children}
            </body>
        </html>
    );
}
