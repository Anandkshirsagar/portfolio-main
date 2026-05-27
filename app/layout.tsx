import ThemeProvider from "@/components/ThemeProvider";
import "./globals.css";

export const metadata = {
  title: "Nagesh Bakre | Frontend Developer",
  description: "Premium portfolio built with Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white dark:bg-bg text-gray-900 bg-bg text-text">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}