import { useState, useEffect } from "react";
import "./App.css";
import logoImg from "./assets/logo.png"; // logoja nga folderi assets
import menuPhoto from "./assets/Etna.jpeg"; // foto brenda menusë (vetëm në telefon)
import Home from "./pages/Home";
import OurServices from "./pages/OurServices";
import About from "./pages/About";
import Contact from "./pages/Contact";

/* ====== NDRYSHO KËTU TË DHËNAT E BIZNESIT ====== */
const INFO = {
  name: "Etna Exchange",
  phone: "+381 63 8337448",
  address: "Preševo, 15 Novembar 36",
  facebook: "https://www.facebook.com/share/1Dykj5UAmK/?mibextid=wwXIfr",
  instagram: "https://www.instagram.com/etnaexchange?bqrl=eTJoanNuMzYyZ253",
  person: "Valon Ahmeti",
  web3formsKey: "6e6ab6b4-630a-4389-a15b-4c1cbfc023c7", // çelësi nga web3forms.com
  mapsEmbed: "https://www.google.com/maps?q=Etna+Exchange,+15+Novembar+36,+Presevo&z=17&output=embed", // z: 15 më larg, 18 më afër
  mapsLink: "https://www.google.com/maps/search/?api=1&query=Etna+Exchange+15+Novembar+36+Presevo",
  logo: logoImg, // logoja e dyqanit (nga src/assets)
  menuImg: menuPhoto, // foto si sfond i menusë në telefon (lëre "" për ta hequr)
};

const T = {
  sq: {
    home: "Ballina",
    services: "Shërbimet",
    about: "Rreth nesh",
    contact: "Kontakti",
    lang: "Gjuha",
    welcome: "Mirë se vini në këmbimoren tonë",
    homeSub: "Shërbimet tona",
    partnersTitle: "Partnerët tanë",
    altaShort: "Paguani faturat dhe obligimet e përditshme shpejt dhe lehtë përmes AltaPay.",
    mgShort: "Dërgoni dhe pranoni para ndërkombëtarisht me MoneyGram.",
    partnersText: "Punojmë me emra të njohur ndërkombëtarë për t'ju ofruar shërbim të sigurt dhe të besueshëm.",
    homeSubText: "Përveç ndërrimit të valutave, te ne mund të paguani rrymën, faturën e telefonit dhe pagesa të tjera, si dhe të dërgoni ose pranoni para përmes partnerëve tanë ndërkombëtarë.",
    wuText: "Western Union është një nga shërbimet më të njohura në botë për dërgimin dhe pranimin e parave. Te ne mund të pranoni para nga familjarët dhe miqtë jashtë vendit, shpejt dhe në mënyrë të sigurt, ose t'i dërgoni ata.",
    riaText: "Ria Money Transfer është shërbim i besuar për transferim parash drejt shumë vendeve të botës. Dërgoni ose pranoni para shpejt dhe lehtë në Etna Exchange.",
    hours: "Orari i punës",
    hoursVal: "E hënë – E shtunë: 08:00 – 19:00",
    phone: "Telefoni",
    location: "Lokacioni",
    servicesTitle: "Çfarë ju ofrojmë",
    svc: ["Ndërrimi i valutave të huaja", "Ndërrimi i euros në dinarë dhe anasjelltas", "USD Exchange – Këmbimi i dollarëve", "CHF Exchange – Këmbimi i frangave zvicerane"],
    payTitle: "Shërbime të tjera",
    pay: ["Pagesa e rrymës", "Pagesa e telefonit", "Dërgimi i parave"],
    fast: "Shërbim i shpejtë dhe korrekt",
    aboutTitle: "Rreth nesh",
    satisfied: "Klientë të kënaqur",
    years: "Vite përvojë",
    contactTitle: "Na kontaktoni",
    role: "Shef / Drejtor",
    call: "Telefono",
    openMaps: "Hap në Google Maps",
    cuTitle: "Na shkruani", cuSub: "Plotësoni formularin dhe do t'ju përgjigjemi sa më shpejt.", cuName: "Emri juaj", cuSurname: "Mbiemri juaj", cuPhone: "Numri i telefonit", cuMsg: "Mesazhi juaj", cuSend: "Dërgo mesazhin", cuSending: "Duke dërguar...", cuSuccess: "Mesazhi u dërgua. Faleminderit, do t'ju kontaktojmë sa më shpejt!", cuError: "Mesazhi nuk u dërgua. Provoni përsëri ose na telefononi.",
    homeText: ["Etna Exchange është vendi ku klientët gjejnë kurse të favorshme këmbimi, shërbim të shpejtë dhe këshilla të sinqerta. Me përvojën tonë shumëvjeçare në këmbimin valutor, ne ofrojmë siguri dhe transparencë në çdo transaksion.", "Qëllimi ynë është ta bëjmë çdo këmbim të thjeshtë, të përshtatshëm dhe pa stres. Ne jemi të përkushtuar të ofrojmë kurse konkurruese këmbimi dhe shërbim të personalizuar për çdo klient.", "Çdo klient trajtohet me respekt, ndershmëri dhe profesionalizëm. Ne besojmë se besimi është baza e çdo transaksioni të suksesshëm. Në Etna Exchange, kënaqësia dhe besimi juaj janë gjithmonë prioritetet tona kryesore."],
    aboutText: ["Etna Exchange është një këmbimore e ndërtuar mbi besimin, korrektësinë dhe respektin ndaj çdo klienti. Qëllimi ynë është që ndërrimi i parave të jetë i thjeshtë, i shpejtë dhe pa halle, qoftë për një shumë të vogël apo për një transaksion më të madh.", "Te ne mund të ndërroni valutat e huaja me kurse të qarta dhe të drejta. Ofrojmë ndërrimin e euros në dinarë dhe anasjelltas, këmbimin e dollarëve amerikanë (USD) dhe të frangave zvicerane (CHF). Çdo kurs shfaqet hapur, pa kosto të fshehura dhe pa befasi në fund.", "Përveç ndërrimit të parave, ju ndihmojmë edhe me pagesat e përditshme. Në një vend të vetëm mund të paguani rrymën, faturën e telefonit dhe të dërgoni para te familjarët e të afërmit tuaj, pa pritur gjatë dhe pa humbur kohë.", "Me mbi 10 vite përvojë në këtë fushë, kemi fituar besimin e klientëve që na vizitojnë çdo ditë. Sot 98% e klientëve tanë janë të kënaqur me shërbimin tonë, dhe kjo është dëshmia më e mirë e punës sonë. Ekipi ynë ju pret gjithmonë me buzëqeshje dhe ju ofron shërbim të shpejtë dhe korrekt."],
  },
  sr: {
    home: "Početna",
    services: "Usluge",
    about: "O nama",
    contact: "Kontakt",
    lang: "Jezik",
    welcome: "Dobrodošli u našu menjačnicu",
    homeSub: "Naše usluge",
    partnersTitle: "Naši partneri",
    altaShort: "Platite račune i svakodnevne obaveze brzo i lako preko AltaPay-a.",
    mgShort: "Šaljite i primajte novac međunarodno uz MoneyGram.",
    partnersText: "Radimo sa poznatim međunarodnim imenima kako bismo vam pružili sigurnu i pouzdanu uslugu.",
    homeSubText: "Pored menjanja valuta, kod nas možete platiti struju, račun za telefon i druge uplate, kao i poslati ili primiti novac preko naših međunarodnih partnera.",
    wuText: "Western Union je jedna od najpoznatijih svetskih usluga za slanje i primanje novca. Kod nas možete brzo i bezbedno primiti novac od porodice i prijatelja iz inostranstva ili im ga poslati.",
    riaText: "Ria Money Transfer je pouzdana usluga za prenos novca u mnoge zemlje sveta. Pošaljite ili primite novac brzo i lako u Etna Exchange-u.",
    hours: "Radno vreme",
    hoursVal: "Ponedeljak – Subota: 08:00 – 19:00",
    phone: "Telefon",
    location: "Lokacija",
    servicesTitle: "Šta vam nudimo",
    svc: ["Menjanje stranih valuta", "Menjanje evra u dinare i obrnuto", "USD Exchange – Menjanje dolara", "CHF Exchange – Menjanje švajcarskih franaka"],
    payTitle: "Ostale usluge",
    pay: ["Plaćanje struje", "Plaćanje telefona", "Slanje novca"],
    fast: "Brza i korektna usluga",
    aboutTitle: "O nama",
    satisfied: "Zadovoljnih klijenata",
    years: "Godina iskustva",
    contactTitle: "Kontaktirajte nas",
    role: "Šef / Direktor",
    call: "Pozovite",
    openMaps: "Otvori u Google Maps",
    cuTitle: "Pišite nam", cuSub: "Popunite formular i odgovorićemo vam što pre.", cuName: "Vaše ime", cuSurname: "Vaše prezime", cuPhone: "Broj telefona", cuMsg: "Vaša poruka", cuSend: "Pošalji poruku", cuSending: "Slanje...", cuSuccess: "Poruka je poslata. Hvala, javićemo vam se što pre!", cuError: "Poruka nije poslata. Pokušajte ponovo ili nas pozovite.",
    homeText: ["Etna Exchange je mesto gde klijenti mogu pronaći povoljne kurseve, brzu uslugu i iskrene savete. Zahvaljujući našem dugogodišnjem iskustvu u menjačkim poslovima, pružamo sigurnost i transparentnost u svakoj transakciji.", "Naš cilj je da svaka razmena bude jednostavna, praktična i bez stresa. Posvećeni smo pružanju konkurentnih kurseva i personalizovane usluge svakom klijentu.", "Prema svakom klijentu odnosimo se sa poštovanjem, iskrenošću i profesionalizmom. Verujemo da je poverenje temelj svake uspešne transakcije. U Etna Exchange-u, vaše zadovoljstvo i poverenje uvek su naši glavni prioriteti."],
    aboutText: ["Etna Exchange je menjačnica izgrađena na poverenju, korektnosti i poštovanju prema svakom klijentu. Naš cilj je da menjanje novca bude jednostavno, brzo i bez briga, bilo da je reč o manjem iznosu ili većoj transakciji.", "Kod nas možete menjati strane valute po jasnim i poštenim kursevima. Nudimo menjanje evra u dinare i obrnuto, kao i menjanje američkih dolara (USD) i švajcarskih franaka (CHF). Svaki kurs je javno istaknut, bez skrivenih troškova i neprijatnih iznenađenja.", "Pored menjanja novca, pomažemo vam i oko svakodnevnih plaćanja. Na jednom mestu možete platiti struju, račun za telefon i poslati novac porodici i bliskima, bez dugog čekanja i gubljenja vremena.", "Sa više od 10 godina iskustva u ovoj oblasti stekli smo poverenje klijenata koji nas posećuju svakog dana. Danas je 98% naših klijenata zadovoljno našom uslugom, što je najbolji dokaz našeg rada. Naš tim vas uvek dočekuje sa osmehom i nudi brzu i korektnu uslugu."],
  },
  en: {
    home: "Home",
    services: "Our Services",
    about: "About",
    contact: "Contact",
    lang: "Language",
    welcome: "Welcome to our exchange office",
    homeSub: "Our services",
    partnersTitle: "Our partners",
    altaShort: "Pay your bills and everyday obligations quickly and easily through AltaPay.",
    mgShort: "Send and receive money internationally with MoneyGram.",
    partnersText: "We work with well-known international names to offer you a safe and reliable service.",
    homeSubText: "Besides currency exchange, you can pay your electricity bill, phone bill and other payments with us, and send or receive money through our international partners.",
    wuText: "Western Union is one of the world's best-known services for sending and receiving money. With us you can quickly and safely receive money from family and friends abroad, or send it to them.",
    riaText: "Ria Money Transfer is a trusted service for sending money to many countries around the world. Send or receive money quickly and easily at Etna Exchange.",
    hours: "Working Hours",
    hoursVal: "Monday – Saturday: 08:00 – 19:00",
    phone: "Phone",
    location: "Location",
    servicesTitle: "What we offer",
    svc: ["Foreign currency exchange", "Euro to dinar exchange and vice versa", "USD Exchange – Dollar exchange", "CHF Exchange – Swiss franc exchange"],
    payTitle: "Other services",
    pay: ["Electricity bill payment", "Phone bill payment", "Money transfer"],
    fast: "Fast and accurate service",
    aboutTitle: "About us",
    satisfied: "Satisfied clients",
    years: "Years of experience",
    contactTitle: "Get in touch",
    role: "Boss / Manager / Director",
    call: "Call now",
    openMaps: "Open in Google Maps",
    cuTitle: "Contact us", cuSub: "Fill in the form and we will get back to you as soon as possible.", cuName: "Your name", cuSurname: "Your surname", cuPhone: "Phone number", cuMsg: "Your message", cuSend: "Send message", cuSending: "Sending...", cuSuccess: "Message sent. Thank you, we will contact you as soon as possible!", cuError: "The message was not sent. Please try again or call us.",
    homeText: ["Etna Exchange is where customers find fair rates, fast service and honest advice. With long experience in currency exchange, we bring security and transparency to every transaction.", "Our goal is to make every exchange simple, convenient and stress-free. We are committed to providing competitive exchange rates and personalized customer service.", "Every customer is treated with respect, honesty and professionalism. We believe that trust is the foundation of every successful transaction. At Etna Exchange, your satisfaction and confidence are always our top priorities."],
    aboutText: ["Etna Exchange is an exchange office built on trust, accuracy and respect for every customer. Our goal is to make exchanging money simple, fast and hassle-free, whether it is a small amount or a larger transaction.", "With us you can exchange foreign currencies at clear and fair rates. We offer euro to dinar exchange and vice versa, as well as US dollars (USD) and Swiss francs (CHF). Every rate is displayed openly, with no hidden costs and no surprises at the end.", "Besides currency exchange, we also help with everyday payments. In one place you can pay your electricity bill, your phone bill and send money to your family and loved ones, without long waits or wasted time.", "With more than 10 years of experience in this field, we have earned the trust of customers who visit us every day. Today 98% of our customers are satisfied with our service, which is the best proof of our work. Our team always welcomes you with a smile and offers fast and accurate service."],
  },
};

const LANGS = [["sq", "Shqip"], ["sr", "Srpski"], ["en", "English"]];
const PAGES = ["home", "services", "about", "contact"];

function Logo() {
  return (
    <svg className="logo logo-svg" viewBox="0 0 48 48" role="img" aria-label="Etna Exchange">
      <circle cx="24" cy="24" r="22" className="lg-bg" />
      <circle cx="24" cy="24" r="18.5" className="lg-ring" />
      <g className="lg-fg">
        <rect x="16" y="10" width="3.5" height="17" />
        <rect x="16" y="10" width="13" height="3.5" />
        <rect x="16" y="16.8" width="10" height="3.5" />
        <rect x="16" y="23.5" width="13" height="3.5" />
      </g>
      <g className="lg-line">
        <path d="M15 32h16M28 29.5l3 2.5-3 2.5" />
        <path d="M33 37H17M20 34.5l-3 2.5 3 2.5" />
      </g>
    </svg>
  );
}

function Social({ info }) {
  return (
    <div className="social">
      <a href={info.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z" /></svg>
      </a>
      <a href={info.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
      </a>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("home");
  const [lang, setLang] = useState("sq");
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const t = T[lang];
  const props = { t, info: INFO, lang };

  // ===== EFEKTET 3D: animacione kur bën scroll + anim i hero-s me miun =====
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) { en.target.classList.add("rv-in"); io.unobserve(en.target); }
        });
      }, { threshold: 0.12 });
      document.querySelectorAll(".card, .banner, .map, .map-link, .person-card, .contact-us, .page > .title, .subtitle").forEach((el, i) => {
        if (!el.classList.contains("rv")) { el.classList.add("rv"); el.style.setProperty("--d", `${(i % 4) * 90}ms`); }
        if (!el.classList.contains("rv-in")) io.observe(el);
      });
      return () => io.disconnect();
    }
  }, [page, lang]);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const move = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = document.documentElement.style;
        r.setProperty("--mx", ((e.clientX / window.innerWidth) - 0.5) * 2);
        r.setProperty("--my", ((e.clientY / window.innerHeight) - 0.5) * 2);
      });
    };
    window.addEventListener("mousemove", move);
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, []);

  const go = (p) => { setPage(p); setOpen(false); setLangOpen(false); window.scrollTo(0, 0); };
  const pick = (c) => { setLang(c); setLangOpen(false); setOpen(false); };

  return (
    <div className="app">
      <header className="header">
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
        <h1 className="brand" onClick={() => go("home")}>
          {INFO.logo ? <img className="logo" src={INFO.logo} alt="" /> : <Logo />}
          {INFO.name}
        </h1>

        <div className={`menu ${open ? "open" : ""}`} style={INFO.menuImg ? { "--menu-img": `url("${INFO.menuImg}")` } : undefined}>
          <button className="menu-close" aria-label="Close menu" onClick={() => setOpen(false)}>&times;</button>
          <nav className="nav">
            {PAGES.map((p) => (
              <button key={p} className={page === p ? "active" : ""} onClick={() => go(p)}>{t[p]}</button>
            ))}
          </nav>
          <div className="tools">
            <div className="lang">
              <button className={`lang-btn ${langOpen ? "open" : ""}`} aria-expanded={langOpen} onClick={() => setLangOpen(!langOpen)}>
                {LANGS.find(([c]) => c === lang)[1]}<span className="chev">&lt;</span>
              </button>
              {langOpen && (
                <>
                  <div className="lang-backdrop" onClick={() => setLangOpen(false)} />
                  <ul className="lang-list">
                    {LANGS.map(([c, n]) => (
                      <li key={c}><button className={lang === c ? "active" : ""} onClick={() => pick(c)}>{n}</button></li>
                    ))}
                  </ul>
                </>
              )}
            </div>
            <Social info={INFO} />
          </div>
        </div>
        {open && <div className="overlay" onClick={() => setOpen(false)} />}
      </header>

      <main>
        {page === "home" && <Home {...props} />}
        {page === "services" && <OurServices {...props} />}
        {page === "about" && <About {...props} />}
        {page === "contact" && <Contact {...props} />}
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} {INFO.name}</span>
      </footer>
    </div>
  );
}








