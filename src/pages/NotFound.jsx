import { Link, useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: 'center', padding: '60px 0' }}>
      <h1
        style={{
          fontSize: '6rem',
          fontWeight: '900',
          color: '#2563eb',
          margin: 0,
        }}
      >
        404
      </h1>

      <h2>Page non trouvée</h2>
      <p>L’adresse demandée n’existe pas sur ce portail.</p>

      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '12px',
          marginTop: '24px',
        }}
      >
        <button
          type="button"
          onClick={() => navigate(-1)}
          style={{
            padding: '10px 18px',
            borderRadius: '8px',
            border: '1px solid #cbd5e1',
            backgroundColor: 'white',
            cursor: 'pointer',
          }}
        >
          ← Page précédente
        </button>

        <Link to="/" className="btn-primary">
          Retour à l’accueil
        </Link>
      </div>
    </div>
  );
}