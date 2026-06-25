function EmptyPage({ title }) {
  return (
    <section className="empty-page">
      <div className="empty-page-title">
        <p className="panel-label">Page</p>
        <h2>{title}</h2>
      </div>
    </section>
  );
}

export default EmptyPage;
