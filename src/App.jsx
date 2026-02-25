const services = [
  "Teräshitsaukset (puikko/MIG)",
  "Korjaushitsaus ja vahvistukset",
  "Asennustyöt ja pienmetallityöt",
  "Nopea apu, kun kone seisoo!"
];

function App() {
  return (
    <main className="page">
      <section className="hero">
        <p className="eyebrow">Piiroisen Liikkuva Paja</p>
        <h1>Hitsausapu suoraan paikan päälle!</h1>
        <p className="lead">
          Onko kauha revennyt, portti vääntynyt tai kaivinkoneen puomi murtunut?
          Älä rahtaa konetta pajalle, minä tuon pajan koneen luokse.
        </p>
        <p className="body">
          Tarjoan ammattitaitoista hitsausta ja metalliasennusta Lappeenrannan ja
          lähikuntien alueella. Kalusto kulkee mukanani, joten työt onnistuvat
          joustavasti iltaisin ja viikonloppuisin suoraan työmaalla tai
          kotipihassasi.
        </p>
        <div className="heroActions">
          <a className="button primary" href="tel:+358401234567">
            Soita heti
          </a>
          <a className="button ghost" href="#yhteys">
            Pyydä tarjous
          </a>
        </div>
      </section>

      <section className="card">
        <h2>Palvelut</h2>
        <ul className="services">
          {services.map((service) => (
            <li key={service}>✅ {service}</li>
          ))}
        </ul>
      </section>

      <section className="card" id="yhteys">
        <h2>Yhteystiedot</h2>
        <p className="ctaText">
          Ota numero talteen hätävaraksi tai pyydä tarjous heti:
          <br />
          <strong>📞 [Puhelinnumerosi] / Piiroinen</strong>
        </p>
        <p className="location">📍 Lappeenranta &amp; ympäristö</p>
      </section>
    </main>
  );
}

export default App;
