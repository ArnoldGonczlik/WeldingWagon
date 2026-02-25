const services = [
  {
    title: "Teräshitsaukset",
    detail: "Puikko- ja MIG-hitsaukset työmaalla, pihassa tai hallilla."
  },
  {
    title: "Korjaushitsaus",
    detail: "Kauhien, puomien, runkojen ja kiinnikkeiden korjaukset sekä vahvistukset."
  },
  {
    title: "Asennus ja metallituki",
    detail: "Pienmetallityöt, osien sovitus ja laitteiden palautus käyttökuntoon."
  }
];

const highlights = [
  { value: "24h", label: "Nopea vaste kiiretilanteisiin" },
  { value: "100%", label: "Liikkuva kalusto mukana" },
  { value: "LPR", label: "Lappeenranta ja lähialueet" }
];

function App() {
  return (
    <main className="page">
      <section className="hero panel">
        <p className="eyebrow">Piiroisen Liikkuva Paja</p>
        <h1>Hitsausapu suoraan paikan päälle</h1>
        <p className="lead">
          Kun kone seisoo, korjaus tehdään nopeasti paikan päällä. Kalustoa ei
          tarvitse siirtää pajalle.
        </p>
        <p className="body">
          Tarjoan ammattitaitoista hitsausta ja metalliasennusta Lappeenrannassa
          ja lähikunnissa. Työt onnistuvat joustavasti iltaisin ja viikonloppuisin
          suoraan työmaalla tai kotipihassa.
        </p>
        <div className="actions">
          <a className="button primary" href="tel:+358401234567">
            Soita 040 123 4567
          </a>
          <a className="button secondary" href="#yhteys">
            Pyydä tarjous
          </a>
        </div>
      </section>

      <section className="panel highlights" aria-label="Tärkeimmät tiedot">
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
          Ota numero talteen hätätilanteita varten tai pyydä tarjous suoraan
          puhelimella.
        </p>
        <p className="contactRow">
          <span>Puhelin</span>
          <strong>040 123 4567 / Piiroinen</strong>
        </p>
        <p className="contactRow">
          <span>Alue</span>
          <strong>Lappeenranta ja ympäristö</strong>
        </p>
      </section>
    </main>
  );
}

export default App;
