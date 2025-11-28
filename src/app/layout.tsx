import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Mikaela Cerillo • Portfolio",
  description: "Personal portfolio website",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900 min-h-screen">

        <nav className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
          <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
            <h1 className="font-bold text-xl">Deku's Girlfriend</h1>
            <div className="flex space-x-6">
              <Link href="/" className="hover:text-blue-600">Home</Link>
              <Link href="/about" className="hover:text-blue-600">About</Link>
              <Link href="/education" className="hover:text-blue-600">Education</Link>
              <Link href="/hobbies" className="hover:text-blue-600">Hobbies</Link>
              <Link href="/contact" className="hover:text-blue-600">Contact</Link>
            </div>
          </div>
        </nav>

        <main className="pt-24 pb-16">
          {children}
        </main>

      </body>
    </html>
  );
}