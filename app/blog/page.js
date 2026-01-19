import Link from "next/link";
import { getAllPosts } from "../data/posts";

// Server Component (par défaut)
export default function BlogPage() {
  // Obtenir les articles (côté serveur)
  const posts = getAllPosts();

  return (
    <div className="container-fluid mx-auto px-4 py-12 bg-gray-50 min-h-screen">

      {/* En-tête */}
      <header className="mb-12 text-center">
        <h1 className="text-5xl font-bold text-indigo-600 mb-4">Blog</h1>
        <p className="text-xl text-gray-600">
          {posts.length} articles disponibles
        </p>
      </header>

      {/* Grille d’articles */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <article
            key={post.id}
            className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
          >
            {/* Badge catégorie */}
            <div className="bg-indigo-600 text-white px-4 py-2 text-sm font-semibold">
              {post.category}
            </div>

            {/* Contenu carte */}
            <div className="p-6">
              {/* Titre */}
              <h2 className="text-2xl font-bold text-gray-900 mb-3 line-clamp-2">
                {post.title}
              </h2>

              {/* Extrait */}
              <p className="text-gray-600 mb-4 line-clamp-3">
                {post.excerpt}
              </p>

              {/* Metadata */}
              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <span>{post.date}</span>
                <span>{post.readTime} min de lecture</span>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Bouton lire */}
              <Link
                href={`/blog/${post.slug}`}
                className="inline-block w-full text-center bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-semibold"
              >
                Lire l’article
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
