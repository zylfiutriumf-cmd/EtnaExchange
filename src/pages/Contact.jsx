export default function Contact({ t, info }) {
  return (
    <section className="page">
      <h2 className="title">{t.contactTitle}</h2>

      <div className="map">
        <iframe title="Etna Exchange" src={info.mapsEmbed} loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />
      </div>
      <a className="btn map-link" href={info.mapsLink} target="_blank" rel="noreferrer">{t.openMaps}</a>

      <div className="person-card">
        <div className="avatar">👨‍💼</div>
        <div className="person-info">
          <h3>{info.person}</h3>
          <p>{t.role}</p>
          <a className="btn" href={`tel:${info.phone.replace(/\s/g, "")}`}>{info.phone}</a>
        </div>
      </div>

      <div className="cards three">
        <div className="card"><h3>{t.phone}</h3><p>{info.phone}</p></div>
        <div className="card"><h3>{t.hours}</h3><p>{t.hoursVal}</p></div>
        <div className="card"><h3>{t.location}</h3><p>{info.address}</p></div>
      </div>
    </section>
  );
}


