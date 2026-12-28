import servicesImg from "../assets/Etna2.jpeg";

const IMAGE = servicesImg;

export default function OurServices({ t, info }) {
  return (
    <section>
      <div className="photo full" style={IMAGE ? { "--img": `url("${IMAGE}")` } : undefined}>
        {IMAGE ? <img src={IMAGE} alt={t.servicesTitle} /> : <span>FOTO</span>}
      </div>
      <div className="page">
        <h2 className="title">{t.servicesTitle}</h2>
        <div className="cards four">
          {t.svc.map((s) => <div className="card" key={s}><h3>{s}</h3></div>)}
        </div>

        <h3 className="subtitle">{t.payTitle}</h3>
        <div className="cards three">
          {t.pay.map((s) => <div className="card dark" key={s}><h3>{s}</h3></div>)}
        </div>

        <div className="banner">{t.fast}</div>
      </div>
    </section>
  );
}










