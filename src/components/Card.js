export default function Card({ icon: Icon, title, children }) {
  return (
    <div className="card">
      {Icon && <Icon size={20} />}
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  );
}
