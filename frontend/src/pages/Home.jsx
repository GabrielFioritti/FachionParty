import Navbar from '../components/Navbar';
import { WHATSAPP_URL, INSTAGRAM_URL, SERVICIOS } from '../constants';

export default function Home() {
  return (
    <>
      <Navbar />

      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Fashion Party</h1>
            <p className="slogan">La diversión asegurada</p>
            <p>
              Salón especializado en eventos infantiles, despedidas y reuniones.
              Creamos momentos inolvidables con decoración, animación y mucha diversión.
            </p>
            <div className="hero-buttons">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                💬 Reservar por WhatsApp
              </a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn btn-instagram">
                📸 Ver Instagram
              </a>
            </div>
          </div>
          <div className="hero-image">
            <img src="/logo.png" alt="Fashion Party - La diversión asegurada" />
          </div>
        </div>
      </section>

      <section id="servicios" className="services">
        <div className="container">
          <h2 className="section-title">Nuestros Servicios</h2>
          <p className="section-subtitle">Todo lo que necesitás para tu celebración</p>
          <div className="services-grid">
            {SERVICIOS.map((s) => (
              <div key={s.title} className="service-card">
                <div className="service-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contacto" className="contact">
        <div className="container">
          <h2 className="section-title">Contactanos</h2>
          <p className="section-subtitle">
            Escribinos y armamos la fiesta perfecta para vos
          </p>
          <div className="contact-buttons">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
              💬 WhatsApp: +598 98 656 914
            </a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              📸 @fashionparty2025
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p><strong>Fashion Party</strong> — La diversión asegurada</p>
          <p>Salón para eventos infantiles · Despedidas · Reuniones</p>
        </div>
      </footer>
    </>
  );
}
