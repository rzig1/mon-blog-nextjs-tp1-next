import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "./components/Navigation";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Mon Blog Next.js",
  description: "Blog réalisé avec Next.js 15 - Master 1 SWM ISITCOM",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className={`${inter.className} bg-gray-50 min-h-screen`}>
        <Navigation />
        {children}
      </body>
    </html>
  );
}

