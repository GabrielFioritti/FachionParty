import { useState } from 'react';
import { Link } from 'react-router-dom';
import { WHATSAPP_URL, INSTAGRAM_URL, SERVICIOS } from '../constants';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="navbar-logo" onClick={() => setOpen(false)}>
          <img src="/logo.png" alt="Fashion Party" />
          <span>Fashion Party</span>
        </Link>

        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Menú">
          {open ? '✕' : '☰'}
        </button>

        <ul className={`navbar-links ${open ? 'open' : ''}`}>
          <li><a href="#servicios" onClick={() => setOpen(false)}>Servicios</a></li>
          <li><a href="#contacto" onClick={() => setOpen(false)}>Contacto</a></li>
          <li>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </li>
          <li>
            <Link to="/admin" onClick={() => setOpen(false)}>Agenda</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
