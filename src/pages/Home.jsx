import homeImg from "../assets/Etna.jpeg";
import iconLogo from "../assets/logo_ARCHITECTURE.jpeg";

const IMAGE = homeImg;

// ===== LOGOT E PARTNERËVE =====
// 1) Vendosi fotot në src/assets  2) Hiq // para import-it  3) Shkruaj p.sh. const WU_LOGO = wuLogo;
// import wuLogo from "../assets/westernunion.png";
// import riaLogo from "../assets/ria.png";
const WU_LOGO = "https://logos-world.net/wp-content/uploads/2023/06/Western-Union-New-Logo.png";
const RIA_LOGO = "https://www.posta.rs/info/pttImageHandler.ashx?ID=3290";

// ===== PARTNERËT E KËMBIMORES =====
// Vendos logon (link https://... ose import nga src/assets), p.sh.:
//   import majancaLogo from "../assets/majanca.png";   const MAJANCA_LOGO = majancaLogo;
const MAJANCA_LOGO = "https://majanca.com/uploads/markat/majanca-plast/majanca-plast-logo-480.webp";
const EUROLEJDA_LOGO = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRg-KoZutpsdL7ko3IzEx5FCY5t-wCnib96GO312DdULMoS5up4lcnKhTF6&s=10";

export default function Home({ t, info, lang }) {
  const paragraphs = Array.isArray(t.homeText) ? t.homeText : [t.homeText];
  const partners = [
    { name: "Western Union", logo: WU_LOGO, text: t.wuText },
    { name: "Ria Money Transfer", logo: RIA_LOGO, text: t.riaText },
  ];
  // Për secilin partner: emri + një fjali për secilën gjuhë
  // fit: "contain" = logoja shfaqet e tërë;  blur: true = kutia mbushet me të njëjtën foto të turbulluar (pa vija të bardha)
  const ourPartners = [
    {
      name: "Majanca",
      logo: MAJANCA_LOGO,
      text: { sq: "Majanca është partneri ynë.", sr: "Majanca je naš partner.", en: "Majanca is our partner." },
    },
    {
      name: "Eurolejda",
      logo: EUROLEJDA_LOGO,
      fit: "contain",
      blur: true,
      text: { sq: "Eurolejda është partneri ynë.", sr: "Eurolejda je naš partner.", en: "Eurolejda is our partner." },
    },
    {
      name: "ICON Architecture",
      logo: iconLogo,
      fit: "contain",
      text: { sq: "ICON Architecture është partneri ynë.", sr: "ICON Architecture je naš partner.", en: "ICON Architecture is our partner." },
    },
  ];
  const pick = (text) => (typeof text === "string" ? text : text[lang]);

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
              <p>{pick(p.text)}</p>
            </div>
          ))}
        </div>

        <h3 className="subtitle">{t.partnersTitle}</h3>
        <div className="cards three partners-two">
          {ourPartners.map((p) => (
            <div
              className={`card partner`}
              key={p.name}
            >
              <div
                className={`logo-slot${p.blur ? " fill" : ""}`}
                style={p.blur && p.logo ? { "--img": `url("${p.logo}")` } : undefined}
              >
                {p.logo ? <img src={p.logo} alt={p.name} style={p.fit ? { objectFit: p.fit } : undefined} /> : <span>{p.name}</span>}
              </div>
              <p>{pick(p.text)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}













