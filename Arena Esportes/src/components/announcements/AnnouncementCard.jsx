import './AnnouncementCard.css';

const AnnouncementCard = ({ announcement }) => {
  return (
    <article className="announcement-card">
      <span className="announcement-card-label">COMUNICADO • #{announcement.id}</span>
      <h2>{announcement.title}</h2>
      <p>{announcement.body}</p>
    </article>
  );
};

export default AnnouncementCard;
