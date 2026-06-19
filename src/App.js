import React, { useState } from 'react';
import './App.css';
import MainMenu from './components/MainMenu';
import CharacterCreation from './components/CharacterCreation';
import GameExplore from './components/GameExplore';
import Combat from './components/Combat';
import Inventory from './components/Inventory';
import Credits from './components/Credits';
import Victory from './components/Victory';
import GameOver from './components/GameOver';

const GAME_STATES = {
  MAIN_MENU: 'main_menu',
  CHARACTER_CREATION: 'character_creation',
  EXPLORING: 'exploring',
  COMBAT: 'combat',
  INVENTORY: 'inventory',
  CREDITS: 'credits',
  VICTORY: 'victory',
  GAME_OVER: 'game_over'
};

const LOCATIONS = {
  GATEWAY: { name: 'The Gateway to Erebos', description: 'Du stehst vor dem Portal zu Erebos. Ein geheimnisvolles schwarzes Tor, das leicht zu vibrieren scheint.' },
  FOREST: { name: 'The Dark Forest', description: 'Ein dichter, düsterer Wald. Die Bäume scheinen zu flüstern und versperren das Licht.' },
  TOWER: { name: 'The Obsidian Tower', description: 'Ein imposanter schwarzer Turm ragt in den Himmel. Ein düsteres Gefühl erfüllt dich.' },
  ABYSS: { name: 'The Abyss', description: 'Die tiefste Stätte des Grauens. Hier residiert der Dunkle Lord selbst.' }
};

const ENEMIES = {
  'Shadow Servant': { hp: 30, attack: 10, defense: 2, experience: 50, gold: 25 },
  'Spectral Guardian': { hp: 45, attack: 12, defense: 3, experience: 75, gold: 40 },
  'Forest Wraith': { hp: 50, attack: 15, defense: 4, experience: 100, gold: 60 },
  'Shadow Beast': { hp: 60, attack: 18, defense: 5, experience: 120, gold: 80 },
  'Dark Cultist': { hp: 55, attack: 16, defense: 4, experience: 110, gold: 70 },
  'Tower Guardian': { hp: 80, attack: 20, defense: 8, experience: 150, gold: 100 },
  'Flame Elemental': { hp: 70, attack: 22, defense: 6, experience: 140, gold: 90 },
  'The Dark Lord': { hp: 200, attack: 30, defense: 10, experience: 500, gold: 250 }
};

function App() {
  const [gameState, setGameState] = useState(GAME_STATES.MAIN_MENU);
  const [player, setPlayer] = useState(null);
  const [currentEnemy, setCurrentEnemy] = useState(null);
  const [erebosKeyObtained, setErebosKeyObtained] = useState(false);
  const [combatLog, setCombatLog] = useState([]);
  const [currentLocation, setCurrentLocation] = useState('GATEWAY');

  const createCharacter = (name, characterClass) => {
    const baseStats = {
      Warrior: { attack: 25, defense: 10, hp: 150, maxHp: 150 },
      Mage: { attack: 30, defense: 2, hp: 80, maxHp: 80 },
      Rogue: { attack: 27, defense: 7, hp: 90, maxHp: 90 }
    };

    const stats = baseStats[characterClass];
    const newPlayer = {
      name,
      class: characterClass,
      level: 1,
      experience: 0,
      hp: stats.hp,
      maxHp: stats.maxHp,
      attack: stats.attack,
      defense: stats.defense,
      gold: 0,
      inventory: []
    };

    setPlayer(newPlayer);
    setGameState(GAME_STATES.EXPLORING);
  };

  const startCombat = () => {
    const location = LOCATIONS[currentLocation];
    const enemies = { GATEWAY: ['Shadow Servant', 'Spectral Guardian'], FOREST: ['Forest Wraith', 'Shadow Beast', 'Dark Cultist'], TOWER: ['Tower Guardian', 'Flame Elemental'], ABYSS: ['The Dark Lord'] };
    const enemyNames = enemies[currentLocation] || [];
    const enemyName = enemyNames[Math.floor(Math.random() * enemyNames.length)];
    const enemyStats = ENEMIES[enemyName];

    setCurrentEnemy({
      name: enemyName,
      hp: enemyStats.hp,
      maxHp: enemyStats.hp,
      attack: enemyStats.attack,
      defense: enemyStats.defense,
      experience: enemyStats.experience,
      gold: enemyStats.gold
    });

    setCombatLog([`⚔️ Ein ${enemyName} erscheint!`]);
    setGameState(GAME_STATES.COMBAT);
  };

  const playerAttack = () => {
    const damage = player.attack + Math.floor(Math.random() * 16 - 5);
    const actualDamage = Math.max(1, damage - Math.floor(currentEnemy.defense / 2));
    const newEnemy = { ...currentEnemy, hp: currentEnemy.hp - actualDamage };
    const newLog = [...combatLog, `→ Du greifst an! [${actualDamage} Schaden]`];

    if (newEnemy.hp <= 0) {
      newLog.push(`✓ ${currentEnemy.name} wurde besiegt!`);
      newLog.push(`+${currentEnemy.experience} Erfahrung`);
      newLog.push(`+${currentEnemy.gold} Gold`);

      const newPlayer = {
        ...player,
        gold: player.gold + currentEnemy.gold,
        experience: player.experience + currentEnemy.experience
      };

      if (currentEnemy.name === 'Tower Guardian' && !erebosKeyObtained) {
        newPlayer.inventory = [...newPlayer.inventory, { name: 'Erebos Key' }];
        setErebosKeyObtained(true);
        newLog.push('✓ Erebos Key erhalten!');
      }

      if (currentEnemy.name === 'The Dark Lord') {
        setPlayer(newPlayer);
        setGameState(GAME_STATES.VICTORY);
        return;
      }

      if (newPlayer.experience >= 100) {
        newPlayer.experience = 0;
        newPlayer.level += 1;
        newPlayer.maxHp += 20;
        newPlayer.hp = newPlayer.maxHp;
        newPlayer.attack += 5;
        newPlayer.defense += 2;
        newLog.push(`🌟 LEVEL UP! Du bist jetzt Level ${newPlayer.level}!`);
      }

      setPlayer(newPlayer);
      setCombatLog(newLog);
      setTimeout(() => setGameState(GAME_STATES.EXPLORING), 2000);
      return;
    }

    setCurrentEnemy(newEnemy);
    setCombatLog(newLog);

    setTimeout(() => {
      enemyAttack(newEnemy, newLog);
    }, 500);
  };

  const enemyAttack = (enemy, log) => {
    const damage = enemy.attack + Math.floor(Math.random() * 16 - 5);
    const actualDamage = Math.max(1, damage - Math.floor(player.defense / 2));
    const newPlayer = { ...player, hp: player.hp - actualDamage };
    const newLog = [...log, `← ${enemy.name} greift an! [${actualDamage} Schaden]`];

    if (newPlayer.hp <= 0) {
      newLog.push('✗ Du bist besiegt worden...');
      newLog.push('Erebos hat dich in seine Dunkelheit gezogen...');
      setPlayer(newPlayer);
      setCombatLog(newLog);
      setTimeout(() => setGameState(GAME_STATES.GAME_OVER), 1500);
      return;
    }

    setPlayer(newPlayer);
    setCombatLog(newLog);
  };

  const travel = (location) => {
    if (location === 'ABYSS' && !erebosKeyObtained) {
      setCombatLog(['✗ Du benötigst die Erebos Key um hierhin zu gelangen!']);
      return;
    }
    setCurrentLocation(location);
  };

  const handleMenuChoice = (choice) => {
    if (choice === 'start') setGameState(GAME_STATES.CHARACTER_CREATION);
    if (choice === 'credits') setGameState(GAME_STATES.CREDITS);
    if (choice === 'quit') window.location.reload();
  };

  return (
    <div className="App">
      {gameState === GAME_STATES.MAIN_MENU && <MainMenu onChoice={handleMenuChoice} />}
      {gameState === GAME_STATES.CHARACTER_CREATION && <CharacterCreation onCreate={createCharacter} />}
      {gameState === GAME_STATES.EXPLORING && player && <GameExplore player={player} currentLocation={currentLocation} onCombat={startCombat} onTravel={travel} onInventory={() => setGameState(GAME_STATES.INVENTORY)} erebosKeyObtained={erebosKeyObtained} />}
      {gameState === GAME_STATES.COMBAT && currentEnemy && player && <Combat player={player} enemy={currentEnemy} onAttack={playerAttack} combatLog={combatLog} />}
      {gameState === GAME_STATES.INVENTORY && player && <Inventory player={player} onBack={() => setGameState(GAME_STATES.EXPLORING)} />}
      {gameState === GAME_STATES.CREDITS && <Credits onBack={() => setGameState(GAME_STATES.MAIN_MENU)} />}
      {gameState === GAME_STATES.VICTORY && player && <Victory player={player} />}
      {gameState === GAME_STATES.GAME_OVER && <GameOver />}
    </div>
  );
}

export default App;