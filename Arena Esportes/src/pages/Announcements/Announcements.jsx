import { useCallback, useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import Footer from '../../components/layout/Footer';
import AnnouncementList from '../../components/announcements/AnnouncementList';
import { getAnnouncements } from '../../services/announcementsService';
import './Announcements.css';

const Announcements = () => {
  const { footerConfig } = useOutletContext();
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadAnnouncements = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const data = await getAnnouncements();
      setAnnouncements(data);
    } catch (err) {
      console.error('Erro ao carregar os comunicados:', err);
      setError('Não foi possível carregar os comunicados. Tente novamente.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAnnouncements();
  }, [loadAnnouncements]);

  return (
    <div className="announcements-page">
      <main className="announcements-main">
        <header className="announcements-heading">
          <span className="announcements-eyebrow">FIQUE POR DENTRO</span>
          <h1>Comunicados e torneios</h1>
          <p>Acompanhe as novidades, avisos e publicações da comunidade TabuSports.</p>
        </header>

        {loading && (
          <p className="announcements-feedback" role="status">
            Carregando comunicados...
          </p>
        )}

        {!loading && error && (
          <div className="announcements-error" role="alert">
            <p>{error}</p>
            <button type="button" onClick={loadAnnouncements}>Tentar novamente</button>
          </div>
        )}

        {!loading && !error && (
          <AnnouncementList announcements={announcements} />
        )}
      </main>

      <Footer {...footerConfig} />
    </div>
  );
};

export default Announcements;
