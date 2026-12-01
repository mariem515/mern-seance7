import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../services/api.js';

export default function ArticleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteError, setDeleteError] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchArticle() {
      setLoading(true);
      setError('');
      setDeleteError('');
      setArticle(null);

      try {
        const response = await api.get(`/articles/${id}`, {
          signal: controller.signal,
        });

        setArticle(response.data);
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(
            err.response?.status === 404
              ? 'Article introuvable.'
              : 'Impossible de charger cet article.'
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchArticle();

    return () => controller.abort();
  }, [id]);

  async function handleDelete() {
    setDeleting(true);
    setDeleteError('');

    try {
      await api.delete(`/articles/${id}`);
      navigate('/articles');
    } catch {
      setDeleteError('Suppression impossible. Vérifie le serveur Express.');
      setDeleting(false);
    }
  }

  if (loading) {
    return <p>Chargement de l’article...</p>;
  }

  if (error) {
    return (
      <div>
        <p role="alert" style={{ color: '#b91c1c' }}>
          {error}
        </p>
        <Link to="/articles">← Retour à la liste</Link>
      </div>
    );
  }

  if (!article) {
    return <p>Article introuvable.</p>;
  }

  return (
    <article className="card">
      <span className="badge">{article.categorie}</span>
      <h1>{article.titre}</h1>
      <p>Auteur : {article.auteur}</p>
      <p style={{ whiteSpace: 'pre-wrap' }}>{article.contenu}</p>

      {deleteError && (
        <p role="alert" style={{ color: '#b91c1c' }}>
          {deleteError}
        </p>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <Link to="/articles">← Retour à la liste</Link>

        <button
          type="button"
          onClick={handleDelete}
          disabled={deleting}
          style={{
            backgroundColor: '#b91c1c',
            color: 'white',
            border: 'none',
            padding: '10px 18px',
            borderRadius: '8px',
            cursor: 'pointer',
          }}
        >
          {deleting ? 'Suppression en cours...' : 'Supprimer'}
        </button>
      </div>
    </article>
  );
}