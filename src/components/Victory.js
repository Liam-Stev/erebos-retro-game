import React from 'react';

const Victory = ({ player }) => {
  return (
    <div className="game-container victory-screen">
      <div className="title" style={{ fontSize: '3em' }}>✨ VICTORY ✨</div>
      <hr className="divider" />

      <div style={{ margin: '40px 0', fontSize: '2em', color: '#00ff00' }}>🏆</div>

      <p style={{ fontSize: '1.3em', margin: '20px 0' }}>Du hast den Dunklen Lord besiegt!</p>

      <p style={{ color: '#00aa00', margin: '20px 0', lineHeight: '1.8' }}>
        Die Kontrolle über Erebos ist gebrochen...<br />
        Du kehrst in die reale Welt zurück...<br />
        Frei vom Fluch des Spiels.
      </p>

      <hr className="divider" />

      <div className="stats-display">
        <div className="stat">
          <div className="stat-label">Final Level</div>
          <div className="stat-value">{player.level}</div>
        </div>
        <div className="stat">
          <div className="stat-label">Final Gold</div>
          <div className="stat-value">{player.gold}</div>
        </div>
        <div className="stat">
          <div className="stat-label">Klasse</div>
          <div className="stat-value">{player.class}</div>
        </div>
        <div className="stat">
          <div className="stat-label">Name</div>
          <div className="stat-value" style={{ fontSize: '0.9em' }}>{player.name}</div>
        </div>
      </div>

      <hr className="divider" />

      <p style={{ margin: '30px 0', fontSize: '1.1em', color: '#00ff00' }}>★ Herzlichen Glückwunsch! ★</p>

      <button className="btn" onClick={() => window.location.reload()}>
        ↻ NEUES SPIEL
      </button>
    </div>
  );
};

export default Victory;