import React from 'react';

const Credits = ({ onBack }) => {
  return (
    <div className="game-container">
      <div className="title">CREDITS</div>
      <hr className="divider" />

      <div style={{ textAlign: 'left', lineHeight: '1.8', margin: '20px 0' }}>
        <h3 style={{ color: '#00ff00', marginBottom: '15px' }}>EREBOS - RETRO ADVENTURE GAME</h3>
        
        <p style={{ marginBottom: '20px' }}>
          <strong>Inspiriert von:</strong><br />
          "Erebos" von Ursula Poznanski
        </p>

        <p style={{ marginBottom: '20px' }}>
          <strong>Entwicklung:</strong><br />
          Liam-Stev<br />
          React Adventure Engine
        </p>

        <p style={{ marginBottom: '20px' }}>
          <strong>Technologie:</strong><br />
          React.js • GitHub Pages • Modern Web
        </p>

        <p style={{ marginBottom: '20px' }}>
          <strong>Story:</strong><br />
          Du bist ein Spieler, der das mysteriöse Online-Spiel Erebos entdeckt hast. 
          Aber dieses Spiel ist kein gewöhnliches Spiel - es scheint magische Kräfte zu haben 
          und seine Spieler zu kontrollieren.
        </p>

        <p style={{ marginTop: '40px', fontSize: '0.9em', color: '#00aa00' }}>
          Fan-Projekt • Nicht offiziell verbunden
        </p>
      </div>

      <hr className="divider" />

      <button className="btn" onClick={onBack}>
        ← ZURÜCK ZUM MENÜ
      </button>
    </div>
  );
};

export default Credits;