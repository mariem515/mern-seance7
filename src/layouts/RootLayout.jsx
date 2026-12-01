import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

export default function RootLayout() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Navbar />

      <main
        className="container"
        style={{ flex: 1, padding: '28px 16px' }}
      >
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}