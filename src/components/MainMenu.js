import React from 'react';

const MainMenu = ({ onChoice }) => {
  return (
    <div className="game-container">
      <div className="title">EREBOS</div>
      <div className="subtitle">━━━ RETRO ADVENTURE GAME ━━━</div>
      
      <p style={{ margin: '30px 0', fontSize: '1.1em', color: '#00aa00' }}>
        Ein interaktives Abenteuer basierend auf dem Roman<br />
        "Erebos" von Ursula Poznanski
      </p>

      <div style={{ textAlign: 'center', margin: '40px 0', color: '#00ff00' }}>
        <p style={{ marginBottom: '20px' }}>
          ███████████  ░░░  ███████████<br />
          ███████████  ░░░  ███████████<br />
          Willkommen, Spieler...
        </p>
      </div>

      <div className="button-group">
        <button className="btn" onClick={() => onChoice('start')}>▶ Spiel Starten</button>
        <button className="btn" onClick={() => onChoice('credits')}>ℹ Credits</button>
        <button className="btn" onClick={() => onChoice('quit')}>✕ Beenden</button>
      </div>

      <p style={{ marginTop: '40px', fontSize: '0.9em', color: '#00aa00' }}>Made with React • Retro Gaming • 2024</p>
    </div>
  );
};

export default MainMenu;