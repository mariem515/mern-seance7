import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api.js';

const categories = ['Tous', 'Architecture', 'Front-End', 'Back-End'];

export default function ArticleList() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [categorieActive, setCategorieActive] = useState('Tous');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchArticles() {
      try {
        const response = await api.get('/articles', {
          signal: controller.signal,
        });

        setArticles(response.data);
      } catch {
        if (!controller.signal.aborted) {
          setError('Impossible de charger les articles. Vérifie le serveur Express.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchArticles();

    return () => controller.abort();
  }, []);

  const articlesFiltres = articles.filter(
    (article) =>
      categorieActive === 'Tous' || article.categorie === categorieActive
  );

  if (loading) {
    return <p>Chargement des articles...</p>;
  }

  if (error) {
    return <p role="alert" style={{ color: '#b91c1c' }}>{error}</p>;
  }

  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px',
          gap: '12px',
        }}
      >
        <h2>Catalogue des articles ({articlesFiltres.length})</h2>
        <Link to="/nouveau" className="btn-primary">
          + Nouvel article
        </Link>
      </div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '10px',
          marginBottom: '24px',
        }}
      >
        {categories.map((categorie) => (
          <button
            key={categorie}
            type="button"
            onClick={() => setCategorieActive(categorie)}
            aria-pressed={categorieActive === categorie}
            style={{
              padding: '10px 16px',
              borderRadius: '8px',
              border: '1px solid #2563eb',
              backgroundColor:
                categorieActive === categorie ? '#2563eb' : 'white',
              color: categorieActive === categorie ? 'white' : '#2563eb',
              cursor: 'pointer',
            }}
          >
            {categorie}
          </button>
        ))}
      </div>

      {articlesFiltres.length === 0 && (
        <p>Aucun article dans cette catégorie.</p>
      )}

      <div className="card-grid">
        {articlesFiltres.map((article) => (
          <article key={article.id} className="card">
            <span className="badge">{article.categorie}</span>
            <h3>{article.titre}</h3>
            <p>{article.contenu}</p>
            <p>Auteur : {article.auteur}</p>

            <Link to={`/articles/${article.id}`}>
              Lire le détail →
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}