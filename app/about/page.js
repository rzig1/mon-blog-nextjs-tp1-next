//app/about/page.js
export default function AboutPage() {
  return (
    <div className="container-fluid mx-auto px-4 py-12 bg-gray-50 ">
      
      {/* En-tête */}
      <header className="mb-12 text-center">
        <h1 className="text-5xl font-bold text-indigo-600 mb-4">
          À propos de moi
        </h1>
        <p className="text-xl text-gray-600">
          Étudiant en Master 1 SWM à l’ISITCOM
        </p>
      </header>

      {/* Section principale */}
      <section className="mb-12 space-y-6">
        <h2 className="text-3xl font-semibold text-gray-800 mb-4">
          Mon parcours
        </h2>

        <div className="bg-white shadow-lg rounded-lg p-8 space-y-4">
          <p className="text-lg text-gray-700 leading-relaxed">
            Je suis actuellement étudiant en Master 1 Software and Web Management
            à l’Institut Supérieur d’Informatique et des Technologies de
            Communication (ISITCOM).
          </p>

          <p className="text-lg text-gray-700 leading-relaxed">
            Ce blog a été créé dans le cadre du cours
            <strong> Framework Frontend II</strong>, enseigné par
            <strong> Abdelweheb GUEDDES</strong>.  
            L’objectif est de maîtriser Next.js 15 et ses nouvelles
            fonctionnalités.
          </p>
        </div>
      </section>

      {/* Section compétences */}
      <section className="mb-12">
        <h2 className="text-3xl font-semibold text-gray-800 mb-6">
          Technologies maîtrisées
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          
          {/* Carte React */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              React
            </h3>
            <p className="text-gray-600">
              Composants, Hooks, State Management
            </p>
          </div>

          {/* Carte Next.js */}
          <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              Next.js
            </h3>
            <p className="text-gray-600">
              App Router, Server Components, SSR
            </p>
          </div>

          {/* Carte Tailwind */}
          <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              Tailwind CSS
            </h3>
            <p className="text-gray-600">
              Utility-first, Responsive Design
            </p>
          </div>

        </div>
      </section>

      {/* Contact */}
      <section className="bg-indigo-50 p-8 rounded-lg">
        <h2 className="text-3xl font-semibold text-gray-800 mb-4">
          Contact
        </h2>
        <p className="text-lg text-gray-700 mb-4">
          N’hésitez pas à me contacter pour toute question ou collaboration !
        </p>
        <div className="space-y-2 text-gray-700">
          <p>Email : hedirziga@gmail.com</p>
          <p>Institution : ISITCOM</p>
          <p>Programme : Master 1 SWM</p>
        </div>
      </section>

    </div>
  );
}
