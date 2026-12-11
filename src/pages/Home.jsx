import homeImg from "../assets/Etna.jpeg";

const IMAGE = homeImg;

// ===== LOGOT E PARTNERËVE =====
// 1) Vendosi fotot në src/assets  2) Hiq // para import-it  3) Shkruaj p.sh. const WU_LOGO = wuLogo;
// import wuLogo from "../assets/westernunion.png";
// import riaLogo from "../assets/ria.png";
const WU_LOGO = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGXDodbmuYWyZsMh3jjHhQNmUOS0b_uMzBnobMhL92PQ&s=10";
const RIA_LOGO = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9SyPFRSIxHjZ0x5p-7j9CfBMRvThdthbt_Iv9yebUgw&s=10";

export default function Home({ t, info }) {
  const paragraphs = Array.isArray(t.homeText) ? t.homeText : [t.homeText];
  const partners = [
    { name: "Western Union", logo: WU_LOGO, text: t.wuText },
    { name: "Ria Money Transfer", logo: RIA_LOGO, text: t.riaText },
  ];

  return (
    <section>
      <div className="photo full" style={IMAGE ? { "--img": `url("${IMAGE}")` } : undefined}>
        {IMAGE ? <img src={IMAGE} alt={info.name} /> : <span>FOTO</span>}
      </div>
      <div className="page">
        <h2 className="title">{t.welcome}</h2>
        <div className="about-text">
          {paragraphs.map((p) => <p className="lead" key={p}>{p}</p>)}
        </div>

        <div className="cards three">
          <div className="card"><h3>{t.phone}</h3><p>{info.phone}</p></div>
          <div className="card"><h3>{t.hours}</h3><p>{t.hoursVal}</p></div>
          <div className="card"><h3>{t.location}</h3><p>{info.address}</p></div>
        </div>

        <h3 className="subtitle">{t.homeSub}</h3>
        <p className="lead">{t.homeSubText}</p>

        <div className="cards two">
          {partners.map((p) => (
            <div className="card partner" key={p.name}>
              <div className="logo-slot">
                {p.logo ? <img src={p.logo} alt={p.name} /> : <span>LOGO</span>}
              </div>
              <h3>{p.name}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}




