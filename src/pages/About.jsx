import etnaImg from "../assets/ETNA.png";

const IMAGE = etnaImg;

export default function About({ t, info }) {
  const paragraphs = Array.isArray(t.aboutText) ? t.aboutText : [t.aboutText];

  return (
    <section>
      <div className="photo cover" style={IMAGE ? { "--img": `url("${IMAGE}")` } : undefined}>
        {IMAGE ? <img src={IMAGE} alt={t.aboutTitle} /> : <span>FOTO</span>}
      </div>
      <div className="page">
        <h2 className="title">{t.aboutTitle}</h2>
        <div className="about-text">
          {paragraphs.map((p) => <p className="lead" key={p}>{p}</p>)}
        </div>
        <div className="cards two">
          <div className="card stat"><div className="big">98%</div><h3>{t.satisfied}</h3></div>
          <div className="card stat dark"><div className="big">8+</div><h3>{t.years}</h3></div>
        </div>
      </div>
    </section>
  );
}








