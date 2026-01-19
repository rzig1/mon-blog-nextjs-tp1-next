import { getPostBySlug, getAllPosts } from "@/app/data/posts";
import { notFound } from "next/navigation";
import Link from "next/link";
import CommentForm from "@/app/components/CommentForm";

// Genere les routes statiques au build (SSG)
export function generateStaticParams() {
  const posts = getAllPosts();

  return posts.map((post) => ({
    slug: post.slug,
  }));
}

// Server Component
export default async function BlogPostPage({ params }) {
  const { slug } = await params;   // <-- déballer params

  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="container-fluid mx-auto px-4 py-12 bg-gray-50 min-h-screen">
      <Link
        href="/blog"
        className="inline-flex items-center text-indigo-600 hover:text-indigo-800 mb-8 font-semibold"
      >
        Retour au blog
      </Link>

      <header className="mb-12">
        <div className="mb-4">
          <span className="bg-indigo-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
            {post.category}
          </span>
        </div>

        <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
          {post.title}
        </h1>

        <div className="flex items-center gap-6 text-gray-600 mb-6">
          <div className="flex items-center gap-2">
            <span className="font-semibold">Auteur :</span>
            <span>{post.author}</span>
          </div>
          <div className="flex items-center gap-2">
            <span>{post.date}</span>
          </div>
          <div className="flex items-center gap-2">
            <span>{post.readTime} min</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
            >
              #{tag}
            </span>
          ))}
        </div>
      </header>

      <hr className="border-gray-300 mb-12" />

      <div className="prose prose-lg max-w-none">
        <p className="text-xl text-gray-700 leading-relaxed mb-8">
          {post.excerpt}
        </p>

        <div className="text-lg text-gray-800 leading-relaxed space-y-6">
          <p>{post.content}</p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
      </div>

      <div className="mt-16 pt-8 border-t border-gray-300">
        <Link
          href="/blog"
          className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors font-semibold"
        >
          Voir tous les articles
        </Link>
      </div>
      <CommentForm />
    </article>
  );
}
