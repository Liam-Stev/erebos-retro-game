import React, { useState } from 'react';

const CharacterCreation = ({ onCreate }) => {
  const [playerName, setPlayerName] = useState('');
  const [selectedClass, setSelectedClass] = useState(null);

  const classes = [
    { name: 'Warrior', description: 'Stark & Widerstandsfähig', stats: 'ATK: 25 | DEF: 10 | HP: 150', icon: '⚔️' },
    { name: 'Mage', description: 'Magisch & Mächtig', stats: 'ATK: 30 | DEF: 2 | HP: 80', icon: '✨' },
    { name: 'Rogue', description: 'Schnell & Präzise', stats: 'ATK: 27 | DEF: 7 | HP: 90', icon: '🗡️' }
  ];

  const handleCreate = () => {
    if (playerName.trim() && selectedClass) {
      onCreate(playerName, selectedClass);
    }
  };

  return (
    <div className="game-container">
      <div className="title">CHARACTER CREATION</div>
      <hr className="divider" />

      <p style={{ margin: '20px 0' }}>Wie heißt du, Spieler?</p>
      <input
        type="text"
        className="input-field"
        placeholder="Dein Name..."
        value={playerName}
        onChange={(e) => setPlayerName(e.target.value)}
        onKeyPress={(e) => e.key === 'Enter' && handleCreate()}
      />

      <p style={{ margin: '30px 0 20px 0' }}>Wähle deine Klasse:</p>

      <div className="character-selection">
        {classes.map((cls) => (
          <div
            key={cls.name}
            className="character-card"
            onClick={() => setSelectedClass(cls.name)}
            style={{
              backgroundColor: selectedClass === cls.name ? 'rgba(0, 255, 0, 0.2)' : 'rgba(0, 170, 0, 0.1)',
              borderColor: selectedClass === cls.name ? '#00ff00' : '#00aa00'
            }}
          >
            <div style={{ fontSize: '2em', marginBottom: '10px' }}>{cls.icon}</div>
            <div style={{ fontSize: '1.2em', fontWeight: 'bold', marginBottom: '10px' }}>{cls.name}</div>
            <div style={{ fontSize: '0.9em', color: '#00aa00', marginBottom: '10px' }}>{cls.description}</div>
            <div style={{ fontSize: '0.85em' }}>{cls.stats}</div>
            {selectedClass === cls.name && <div style={{ marginTop: '10px', color: '#00ff00' }}>✓ AUSGEWÄHLT</div>}
          </div>
        ))}
      </div>

      <hr className="divider" />

      <div className="button-group">
        <button
          className="btn"
          onClick={handleCreate}
          disabled={!playerName.trim() || !selectedClass}
          style={{ opacity: playerName.trim() && selectedClass ? 1 : 0.5, cursor: playerName.trim() && selectedClass ? 'pointer' : 'not-allowed' }}
        >
          ▶ BEGINNEN
        </button>
      </div>
    </div>
  );
};

export default CharacterCreation;