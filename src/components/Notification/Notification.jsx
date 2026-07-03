import './Notification.css';

const Notification = ({ notification }) => {
  if (!notification) return null;

  const className = `notification notification--${notification.type}`;

  return (
    <div className={className} role="alert" aria-live="assertive">
      {notification.message}
    </div>
  );
};

export default Notification;
