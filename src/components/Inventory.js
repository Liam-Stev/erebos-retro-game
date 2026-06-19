import React from 'react';

const Inventory = ({ player, onBack }) => {
  return (
    <div className="game-container">
      <div className="title">🎒 INVENTAR</div>
      <hr className="divider" />

      <div className="stats-display">
        <div className="stat">
          <div className="stat-label">Level</div>
          <div className="stat-value">{player.level}</div>
        </div>
        <div className="stat">
          <div className="stat-label">Experience</div>
          <div className="stat-value">{player.experience}/100</div>
        </div>
        <div className="stat">
          <div className="stat-label">Gold</div>
          <div className="stat-value">{player.gold} 💰</div>
        </div>
        <div className="stat">
          <div className="stat-label">Items</div>
          <div className="stat-value">{player.inventory.length}</div>
        </div>
      </div>

      <hr className="divider" />

      <div style={{ textAlign: 'left', margin: '20px 0' }}>
        <h3 style={{ marginBottom: '15px', color: '#00ff00' }}>Charakter Stats:</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
          <div>ATK: <span style={{ color: '#00ff00', fontWeight: 'bold' }}>{player.attack}</span></div>
          <div>DEF: <span style={{ color: '#00ff00', fontWeight: 'bold' }}>{player.defense}</span></div>
          <div>HP: <span style={{ color: '#00ff00', fontWeight: 'bold' }}>{player.hp}/{player.maxHp}</span></div>
          <div>Klasse: <span style={{ color: '#00ff00', fontWeight: 'bold' }}>{player.class}</span></div>
        </div>
      </div>

      <hr className="divider" />

      {player.inventory.length > 0 ? (
        <>
          <h3 style={{ marginBottom: '15px', color: '#00ff00' }}>Items:</h3>
          <div className="inventory-grid">
            {player.inventory.map((item, idx) => (
              <div key={idx} className="inventory-item">
                <div style={{ marginBottom: '10px' }}>📦</div>
                <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>{item.name}</div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <p style={{ color: '#00aa00', margin: '30px 0' }}>Dein Inventar ist leer!</p>
      )}

      <hr className="divider" />

      <button className="btn" onClick={onBack}>
        ← ZURÜCK
      </button>
    </div>
  );
};

export default Inventory;