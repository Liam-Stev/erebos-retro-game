import React from 'react';

const GameOver = () => {
  return (
    <div className="game-container">
      <div className="title" style={{ fontSize: '3em', color: '#ff3333' }}>✗ GAME OVER ✗</div>
      <hr className="divider" />

      <div style={{ margin: '40px 0', fontSize: '2em', color: '#ff3333' }}>☠️</div>

      <p style={{ fontSize: '1.3em', margin: '20px 0', color: '#ff6666' }}>Du bist besiegt worden...</p>

      <p style={{ color: '#ff3333', margin: '20px 0', lineHeight: '1.8' }}>
        Erebos hat dich in seine Dunkelheit gezogen...<br />
        Du kehrst nicht in die reale Welt zurück.
      </p>

      <hr className="divider" />

      <p style={{ margin: '30px 0', fontSize: '1.1em', color: '#ff6666' }}>VERSUCH ES ERNEUT</p>

      <button className="btn" onClick={() => window.location.reload()}>
        ↻ NEUES SPIEL
      </button>
    </div>
  );
};

export default GameOver;