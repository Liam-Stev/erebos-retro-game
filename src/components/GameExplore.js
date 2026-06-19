import React, { useState } from 'react';

const GameExplore = ({ player, currentLocation, onCombat, onTravel, onInventory, erebosKeyObtained }) => {
  const [showTravelMenu, setShowTravelMenu] = useState(false);
  const [message, setMessage] = useState('');

  const LOCATIONS = {
    GATEWAY: { name: 'The Gateway to Erebos', description: 'Du stehst vor dem Portal zu Erebos. Ein geheimnisvolles schwarzes Tor, das leicht zu vibrieren scheint.' },
    FOREST: { name: 'The Dark Forest', description: 'Ein dichter, düsterer Wald. Die Bäume scheinen zu flüstern und versperren das Licht.' },
    TOWER: { name: 'The Obsidian Tower', description: 'Ein imposanter schwarzer Turm ragt in den Himmel. Ein düsteres Gefühl erfüllt dich.' },
    ABYSS: { name: 'The Abyss', description: 'Die tiefste Stätte des Grauens. Hier residiert der Dunkle Lord selbst.' }
  };

  const locations = LOCATIONS[currentLocation];
  const hpPercentage = (player.hp / player.maxHp) * 100;

  const handleExplore = () => {
    if (Math.random() > 0.4) {
      setMessage('✓ Du hast ein Health Potion gefunden!');
    } else {
      setMessage('✗ Du hast nichts gefunden...');
    }
  };

  const locations_array = [
    { key: 'GATEWAY', name: 'The Gateway to Erebos', canAccess: true },
    { key: 'FOREST', name: 'The Dark Forest', canAccess: true },
    { key: 'TOWER', name: 'The Obsidian Tower', canAccess: true },
    { key: 'ABYSS', name: 'The Abyss', canAccess: erebosKeyObtained }
  ];

  return (
    <div className="game-container">
      <div className="title" style={{ fontSize: '2em' }}>EXPLORATION</div>
      <hr className="divider" />

      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <div style={{ fontSize: '1.5em', fontWeight: 'bold', marginBottom: '10px' }}>📍 {locations.name}</div>
      </div>

      <div className="location-description">{locations.description}</div>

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
          <div className="stat-label">Inventar</div>
          <div className="stat-value">{player.inventory.length}</div>
        </div>
      </div>

      <div>
        <div style={{ marginBottom: '5px', textAlign: 'left', color: '#00aa00' }}>HP</div>
        <div className="hp-bar">
          <div className="hp-fill" style={{ width: `${hpPercentage}%` }}>
            {player.hp}/{player.maxHp}
          </div>
        </div>
      </div>

      {message && (
        <div style={{
          padding: '15px',
          margin: '15px 0',
          backgroundColor: 'rgba(0, 170, 0, 0.1)',
          border: '2px solid #00ff00',
          borderRadius: '5px'
        }}>
          {message}
        </div>
      )}

      <hr className="divider" />

      {!showTravelMenu ? (
        <div className="button-group">
          <button className="btn" onClick={onCombat}>⚔️ Kämpfe</button>
          <button className="btn" onClick={handleExplore}>🔍 Erkunde Umgebung</button>
          <button className="btn" onClick={() => setShowTravelMenu(true)}>🗺️ Reise</button>
          <button className="btn" onClick={onInventory}>🎒 Inventar</button>
        </div>
      ) : (
        <div>
          <div style={{ fontSize: '1.1em', marginBottom: '20px' }}>Wohin möchtest du reisen?</div>
          <div className="travel-menu">
            {locations_array.map((loc) => (
              <button
                key={loc.key}
                className={`location-btn ${!loc.canAccess ? 'disabled' : ''}`}
                onClick={() => {
                  if (loc.canAccess) {
                    onTravel(loc.key);
                    setShowTravelMenu(false);
                  } else {
                    setMessage('✗ Du benötigst die Erebos Key!');
                  }
                }}
                disabled={!loc.canAccess}
              >
                {currentLocation === loc.key && '📍 '}
                {loc.name}
                {!loc.canAccess && ' 🔒'}
              </button>
            ))}
          </div>
          <button className="btn" style={{ marginTop: '20px' }} onClick={() => setShowTravelMenu(false)}>← Zurück</button>
        </div>
      )}
    </div>
  );
};

export default GameExplore;