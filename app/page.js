//app/page.js
export default function HomePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="text-center space-y-6">
        <h1 className="text-6xl font-bold text-gray-900">
          Mon Blog Next.js
        </h1>

        <p className="text-2xl text-gray-600">
          Bienvenue sur mon blog personnel
        </p>

        <p className="text-lg text-gray-500 max-w-2xl mx-auto">
          Projet réalisé dans le cadre du cours Framework Frontend II
          <br />
          Master 1 SWM - ISITCOM
        </p>
      </div>
    </div>
  );
}
