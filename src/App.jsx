const services = [
  {
    title: "Kenttähitsaus",
    detail:
      "Puikko- ja MIG-hitsaukset suoraan työmaalla, metsätiellä tai pihassa ilman turhaa siirtorumbaa."
  },
  {
    title: "Raskaan kaluston korjaukset",
    detail:
      "Kauhien, puomien, runkojen ja kiinnikkeiden korjaukset sekä vahvistukset kiireellisiin seisokkeihin."
  },
  {
    title: "Asennus ja käyttökuntoon palautus",
    detail:
      "Osien sovitus, pienmetallityöt ja käytännön ratkaisut koneille, jotka pitää saada takaisin töihin."
  }
];

const highlights = [
  { value: "24h", label: "Nopea vaste kiiretilanteissa" },
  { value: "100%", label: "Liikkuva kalusto mukana" },
  { value: "LPR", label: "Lappeenranta, kylät ja metsäreitit" }
];

function WelderGraphic() {
  return (
    <svg
      viewBox="0 0 420 260"
      role="img"
      aria-label="Hitsaaja työssään"
      className="welderSvg"
    >
      <defs>
        <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4d5863" />
          <stop offset="100%" stopColor="#26323d" />
        </linearGradient>
        <linearGradient id="spark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffe7a3" />
          <stop offset="100%" stopColor="#ff8a2a" />
        </linearGradient>
      </defs>

      <rect x="35" y="160" width="350" height="18" rx="6" fill="#202a33" />
      <rect x="42" y="178" width="338" height="10" rx="4" fill="#161d24" />

      <ellipse cx="192" cy="88" rx="34" ry="28" fill="#11171d" />
      <rect x="171" y="85" width="42" height="14" rx="5" fill="#2e3b47" />
      <circle cx="176" cy="92" r="4" fill="#8fa6ba" />

      <rect x="160" y="110" width="62" height="56" rx="14" fill="url(#metal)" />
      <rect x="143" y="122" width="35" height="16" rx="8" fill="#3a4957" />
      <rect x="205" y="126" width="44" height="13" rx="6" fill="#3a4957" />
      <rect x="248" y="124" width="44" height="9" rx="4" fill="#141a20" />

      <rect x="154" y="164" width="20" height="52" rx="8" fill="#2d3a47" />
      <rect x="205" y="164" width="20" height="52" rx="8" fill="#2d3a47" />
      <rect x="148" y="212" width="34" height="10" rx="5" fill="#171f27" />
      <rect x="198" y="212" width="34" height="10" rx="5" fill="#171f27" />

      <circle cx="292" cy="130" r="7" fill="url(#spark)" />
      <circle cx="305" cy="119" r="5" fill="url(#spark)" />
      <circle cx="317" cy="128" r="4" fill="url(#spark)" />
      <circle cx="301" cy="141" r="4" fill="url(#spark)" />
      <circle cx="318" cy="142" r="3" fill="url(#spark)" />

      <line x1="288" y1="126" x2="330" y2="103" stroke="#9db3c6" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function App() {
  return (
    <main className="page">
      <section className="hero panel">
        <div className="heroCopy">
          <p className="eyebrow">Piiroisen Liikkuva Paja</p>
          <h1>Hitsausapua niille, jotka tekevat tyot valmiiksi kelissa kuin kelissa</h1>
          <p className="lead">
            Kun kone hyytyy keskella metsareittia tai kaukana hallista, korjaus tehdään
            paikan paalla. Tyo jatkuu samana paivana.
          </p>
          <p className="body">
            Palvelu on tehty kokeneille ammattilaisille, urakoitsijoille ja tiloille,
            joissa kalusto on elinehto. Suora puhe, pitavat ratkaisut ja kunnon tyojalki.
          </p>

          <div className="actions">
            <a className="button primary" href="tel:+358401234567">
              Soita 040 123 4567
            </a>
            <a className="button secondary" href="#yhteys">
              Pyyda tarjous
            </a>
          </div>
        </div>

        <div className="heroVisual">
          <div className="welderCard">
            <WelderGraphic />
            <p>Kenttaolosuhteet tuttuja: korjaus onnistuu siella missa kone seisoo.</p>
          </div>
        </div>
      </section>

      <section className="panel highlights" aria-label="Tarkeimmat tiedot">
        {highlights.map((item) => (
          <article key={item.value} className="highlightCard">
            <p className="highlightValue">{item.value}</p>
            <p className="highlightLabel">{item.label}</p>
          </article>
        ))}
      </section>

      <section className="panel">
        <h2>Palvelut</h2>
        <div className="services">
          {services.map((service) => (
            <article key={service.title} className="serviceCard">
              <h3>{service.title}</h3>
              <p>{service.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="panel contact" id="yhteys">
        <h2>Yhteystiedot</h2>
        <p className="body">
          Ota numero talteen. Kun seisokki tulee, saat vastauksen nopeasti.
        </p>
        <p className="contactRow">
          <span>Puhelin</span>
          <strong>040 123 4567 / Piiroinen</strong>
        </p>
        <p className="contactRow">
          <span>Toiminta-alue</span>
          <strong>Lappeenranta, lahikunnat ja syrjaisemmat kohteet</strong>
        </p>
      </section>
    </main>
  );
}

export default App;
