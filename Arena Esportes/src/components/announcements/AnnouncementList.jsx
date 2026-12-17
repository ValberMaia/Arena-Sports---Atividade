import AnnouncementCard from './AnnouncementCard';
import './AnnouncementList.css';

const AnnouncementList = ({ announcements }) => {
  if (!announcements.length) {
    return <p className="announcement-empty">Nenhum comunicado disponível no momento.</p>;
  }

  return (
    <section className="announcement-list" aria-label="Lista de comunicados">
      {announcements.map((announcement) => (
        <AnnouncementCard key={announcement.id} announcement={announcement} />
      ))}
    </section>
  );
};

export default AnnouncementList;
