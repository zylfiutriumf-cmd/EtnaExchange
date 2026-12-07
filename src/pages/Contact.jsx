import { useState } from "react";

export default function Contact({ t, info }) {
  const [form, setForm] = useState({ name: "", surname: "", phone: "", message: "" });
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const [status, setStatus] = useState(""); // "", "sending", "success", "error"
  const empty = { name: "", surname: "", phone: "", message: "" };

  // Nëse ka çelës Web3Forms (te INFO në App.jsx) → dërgon në email.
  // Nëse çelësi është bosh → hap WhatsApp te numri i biznesit.
  const send = async (e) => {
    e.preventDefault();
    const fullName = `${form.name} ${form.surname}`;

    if (!info.web3formsKey) {
      const text = `${fullName} (${form.phone})\n${form.message}`;
      const number = info.phone.replace(/\D/g, "");
      window.open(`https://wa.me/${number}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: info.web3formsKey,
          subject: `Mesazh i ri nga ${fullName} – ${info.name}`,
          from_name: info.name,
          name: fullName,
          phone: form.phone,
          message: form.message,
        }),
      });
      const data = await res.json();
      if (data.success) { setStatus("success"); setForm(empty); } else { setStatus("error"); }
    } catch {
      setStatus("error");
    }
  };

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

      <div className="contact-us">
        <h2 className="title">{t.cuTitle}</h2>
        <p className="lead">{t.cuSub}</p>
        <form className="cu-form" onSubmit={send}>
          <div className="cu-row">
            <input name="name" value={form.name} onChange={change} placeholder={t.cuName} required />
            <input name="surname" value={form.surname} onChange={change} placeholder={t.cuSurname} required />
          </div>
          <input name="phone" type="tel" value={form.phone} onChange={change} placeholder={t.cuPhone} required />
          <textarea name="message" rows="5" value={form.message} onChange={change} placeholder={t.cuMsg} required />
          <button type="submit" className="btn" disabled={status === "sending"}>{status === "sending" ? t.cuSending : t.cuSend}</button>
          {status === "success" && <p className="cu-status">{t.cuSuccess}</p>}
          {status === "error" && <p className="cu-status">{t.cuError}</p>}
        </form>
      </div>
    </section>
  );
}



