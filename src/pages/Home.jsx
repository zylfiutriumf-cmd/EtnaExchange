import homeImg from "../assets/Etna.jpeg";

const IMAGE = homeImg;

export default function Home({ t, info }) {
  return (
    <section>
      <div className="photo full" style={IMAGE ? { "--img": `url("${IMAGE}")` } : undefined}>
        {IMAGE ? <img src={IMAGE} alt={info.name} /> : <span>FOTO</span>}
      </div>
      <div className="page">
        <h2 className="title">{t.welcome}</h2>
        <div className="about-text">
          {(Array.isArray(t.homeText) ? t.homeText : [t.homeText]).map((p) => <p className="lead" key={p}>{p}</p>)}
        </div>
        <div className="cards three">
          <div className="card"><h3>{t.phone}</h3><p>{info.phone}</p></div>
          <div className="card"><h3>{t.hours}</h3><p>{t.hoursVal}</p></div>
          <div className="card"><h3>{t.location}</h3><p>{info.address}</p></div>
        </div>
      </div>
    </section>
  );
}


