import React from 'react';

const Combat = ({ player, enemy, onAttack, combatLog }) => {
  const playerHpPercentage = (player.hp / player.maxHp) * 100;
  const enemyHpPercentage = (enemy.hp / enemy.maxHp) * 100;

  return (
    <div className="game-container">
      <div className="title">⚔️ COMBAT ⚔️</div>
      <hr className="divider" />

      <div className="enemy-stats" style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: '20px', margin: '20px 0' }}>
        <div>
          <div style={{ fontSize: '1.3em', marginBottom: '10px' }}>{player.name} (Du)</div>
          <div className="stat" style={{ marginBottom: '10px' }}>
            <div className="stat-label">Level</div>
            <div className="stat-value">{player.level}</div>
          </div>
          <div style={{ color: '#00aa00' }}>ATK: {player.attack} | DEF: {player.defense}</div>
        </div>
        <div>
          <div style={{ fontSize: '1.1em', color: '#ff6600', marginBottom: '10px' }}>VS</div>
        </div>
        <div>
          <div style={{ fontSize: '1.3em', marginBottom: '10px', color: '#ff3333' }}>{enemy.name}</div>
          <div className="stat" style={{ marginBottom: '10px' }}>
            <div className="stat-label">HP</div>
            <div className="stat-value">{enemy.hp}/{enemy.maxHp}</div>
          </div>
          <div style={{ color: '#ff6666' }}>ATK: {enemy.attack} | DEF: {enemy.defense}</div>
        </div>
      </div>

      <div style={{ marginTop: '30px', marginBottom: '20px' }}>
        <div style={{ marginBottom: '5px', textAlign: 'left', color: '#00aa00' }}>Deine HP</div>
        <div className="hp-bar">
          <div className="hp-fill" style={{ width: `${playerHpPercentage}%` }}>
            {player.hp}/{player.maxHp}
          </div>
        </div>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <div style={{ marginBottom: '5px', textAlign: 'left', color: '#ff3333' }}>{enemy.name} HP</div>
        <div className="hp-bar">
          <div className="hp-fill" style={{
            width: `${enemyHpPercentage}%`,
            backgroundColor: '#ff3333'
          }}>
            {enemy.hp}/{enemy.maxHp}
          </div>
        </div>
      </div>

      <div className="combat-log">
        {combatLog.map((log, idx) => (
          <div key={idx} className="log-entry">
            {log}
          </div>
        ))}
      </div>

      <hr className="divider" />

      <div className="button-group">
        <button className="btn" onClick={onAttack}>⚔️ ATTACKIEREN</button>
        <button className="btn" style={{ opacity: 0.5, cursor: 'not-allowed' }}>🛡️ VERTEIDIG (Soon)</button>
        <button className="btn" style={{ opacity: 0.5, cursor: 'not-allowed' }}>🧪 ITEM (Soon)</button>
      </div>
    </div>
  );
};

export default Combat;