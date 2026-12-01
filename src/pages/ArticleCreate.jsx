import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api.js';

export default function ArticleCreate() {
  const [titre, setTitre] = useState('');
  const [categorie, setCategorie] = useState('Architecture');
  const [contenu, setContenu] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    if (!titre.trim() || !contenu.trim()) {
      setError('Renseigne le titre et le contenu.');
      return;
    }

    setSubmitting(true);

    try {
      await api.post('/articles', {
        titre: titre.trim(),
        categorie,
        contenu: contenu.trim(),
      });

      navigate('/articles');
    } catch {
      setError('Publication impossible. Vérifie que le serveur Express tourne.');
      setSubmitting(false);
    }
  }

  return (
    <section className="card">
      <h2>Publier un article</h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '16px' }}>
          <label htmlFor="titre">Titre</label>
          <input
            id="titre"
            type="text"
            value={titre}
            onChange={(event) => setTitre(event.target.value)}
            required
            disabled={submitting}
            style={{ display: 'block', width: '100%', boxSizing: 'border-box' }}
          />
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label htmlFor="categorie">Catégorie</label>
          <select
            id="categorie"
            value={categorie}
            onChange={(event) => setCategorie(event.target.value)}
            disabled={submitting}
            style={{ display: 'block', width: '100%' }}
          >
            <option value="Architecture">Architecture</option>
            <option value="Front-End">Front-End</option>
            <option value="Back-End">Back-End</option>
            <option value="Cybersecurite">Cybersécurité</option>
          </select>
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label htmlFor="contenu">Contenu</label>
          <textarea
            id="contenu"
            rows={6}
            value={contenu}
            onChange={(event) => setContenu(event.target.value)}
            required
            disabled={submitting}
            style={{ display: 'block', width: '100%', boxSizing: 'border-box' }}
          />
        </div>

        {error && (
          <p role="alert" style={{ color: '#b91c1c' }}>
            {error}
          </p>
        )}

        <button
          type="submit"
          className="btn-primary"
          disabled={submitting}
        >
          {submitting ? 'Publication en cours...' : 'Publier'}
        </button>
      </form>
    </section>
  );
}