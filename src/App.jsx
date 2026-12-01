import { Routes, Route } from 'react-router-dom';
import RootLayout from './layouts/RootLayout.jsx';
import Accueil from './pages/Accueil.jsx';
import ArticleList from './pages/ArticleList.jsx';
import ArticleDetail from './pages/ArticleDetail.jsx';
import ArticleCreate from './pages/ArticleCreate.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>
        <Route index element={<Accueil />} />
        <Route path="articles" element={<ArticleList />} />
        <Route path="articles/:id" element={<ArticleDetail />} />
        <Route path="nouveau" element={<ArticleCreate />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}