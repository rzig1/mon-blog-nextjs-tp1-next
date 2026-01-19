export const blogPosts = [
  {
    id: 1,
    slug: "introduction-nextjs",
    title: "Introduction à Next.js 15",
    excerpt:
      "Découvrez les nouveautés de Next.js 15 et l'App Router révolutionnaire.",
    content: "Next.js 15 apporte de nombreuses améliorations ...",
    author: "Votre Nom",
    date: "2026-01-15",
    category: "Tutorial",
    readTime: 5,
    tags: ["Next.js", "React", "Web Dev"],
  },
  {
    id: 2,
    slug: "server-components",
    title: "Server Components : Le Futur de React",
    excerpt:
      "Comprendre les Server Components et comment ils révolutionnent React.",
    content: "Les Server Components permettent ...",
    author: "Votre Nom",
    date: "2026-01-12",
    category: "Avancé",
    readTime: 8,
    tags: ["React", "Server Components"],
  },
  {
    id: 3,
    slug: "tailwind-css-guide",
    title: "Guide Complet Tailwind CSS",
    excerpt:
      "Maîtriser Tailwind CSS pour des designs rapides et modernes.",
    content: "Tailwind CSS est un framework utility-first ...",
    author: "Votre Nom",
    date: "2026-01-10",
    category: "Design",
    readTime: 6,
    tags: ["CSS", "Tailwind", "Design"],
  },
  {
    id: 4,
    slug: "api-routes-nextjs",
    title: "API Routes dans Next.js",
    excerpt: "Créer un backend complet directement dans Next.js.",
    content: "Next.js permet de créer des API routes ...",
    author: "Votre Nom",
    date: "2026-01-08",
    category: "Backend",
    readTime: 7,
    tags: ["Next.js", "API", "Backend"],
  },
  {
    id: 5,
    slug: "deploiement-vercel",
    title: "Déployer sur Vercel en 5 minutes",
    excerpt: "Guide rapide pour déployer votre application Next.js sur Vercel.",
    content: "Vercel est la plateforme idéale pour Next.js ...",
    author: "Votre Nom",
    date: "2026-01-05",
    category: "Deployment",
    readTime: 4,
    tags: ["Vercel", "Deployment", "Next.js"],
  },
];

// Fonction pour obtenir tous les articles
export function getAllPosts() {
  return blogPosts;
}

// Fonction pour obtenir un article par slug
export function getPostBySlug(slug) {
  return blogPosts.find((post) => post.slug === slug);
}
