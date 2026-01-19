//app/components/Navigation.js
import Link from "next/link";

export default function Navigation() {
  return (
    <nav className="bg-indigo-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          
          <Link
            href="/"
            className="text-2xl font-bold hover:text-indigo-200 transition-colors"
          >
            MonBlog
          </Link>

          <div className="flex gap-6">
            <Link
              href="/"
              className="text-lg hover:text-indigo-200 transition-colors"
            >
              Accueil
            </Link>

            <Link
              href="/blog"
              className="text-lg hover:text-indigo-200 transition-colors"
            >
              Blog
            </Link>

            <Link
              href="/about"
              className="text-lg hover:text-indigo-200 transition-colors"
            >
              À propos
            </Link>
          </div>

        </div>
      </div>
    </nav>
  );
}
