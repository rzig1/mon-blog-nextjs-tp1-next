'use client'; // DIRECTIVE CLIENT COMPONENT

import { useState } from 'react';

export default function CommentForm() {
  // States pour le formulaire
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Handler soumission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation simple
    if (!name || !email || !comment) {
      alert('Veuillez remplir tous les champs');
      return;
    }

    // Simulation envoi (dans un vrai projet : fetch vers API)
    console.log('Commentaire soumis :', { name, email, comment });

    // Afficher message succes
    setSubmitted(true);

    // Reset formulaire
    setName('');
    setEmail('');
    setComment('');

    // Cacher message apres 3 secondes
    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-8 mt-12">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">
        Laisser un commentaire
      </h2>

      {/* Message succes */}
      {submitted && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
          Commentaire envoyé avec succès !
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Champ Nom */}
        <div>
          <label
            htmlFor="name"
            className="block text-gray-700 font-semibold mb-2"
          >
            Nom
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Votre nom"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>

        {/* Champ Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-gray-700 font-semibold mb-2"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="votre@email.com"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>

        {/* Champ Commentaire */}
        <div>
          <label
            htmlFor="comment"
            className="block text-gray-700 font-semibold mb-2"
          >
            Commentaire
          </label>
          <textarea
            id="comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Votre commentaire..."
            rows={6}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
          ></textarea>
        </div>

        {/* Bouton Submit */}
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors font-semibold text-lg"
        >
          Envoyer le commentaire
        </button>
      </form>
    </div>
  );
}
