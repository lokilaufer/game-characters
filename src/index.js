import {
  Bowman,
  Swordsman,
  Magician,
  Daemon,
  Undead,
  Zombie
} from './js/index.js';  // Здесь должно быть именно так!

// Создаем персонажей
const characters = [
  new Bowman('Legolas'),
  new Swordsman('Aragorn'),
  new Magician('Gandalf'),
  new Daemon('Balrog'),
  new Undead('Wight'),
  new Zombie('Walker')
];

// Отображаем персонажей на странице
const app = document.getElementById('app');
if (app) {
  // Добавляем простые стили
  app.style.fontFamily = 'Arial, sans-serif';
  app.style.display = 'grid';
  app.style.gridTemplateColumns = 'repeat(auto-fill, minmax(250px, 1fr))';
  app.style.gap = '20px';
  app.style.padding = '20px';

  characters.forEach(char => {
    const card = document.createElement('div');
    card.style.background = '#f9f9f9';
    card.style.border = '1px solid #ddd';
    card.style.borderRadius = '8px';
    card.style.padding = '15px';
    card.style.boxShadow = '0 2px 5px rgba(0,0,0,0.1)';

    // Определяем цвет для типа персонажа
    let typeColor = '#3498db';
    switch(char.type) {
      case 'Bowman': typeColor = '#27ae60'; break;
      case 'Swordsman': typeColor = '#e67e22'; break;
      case 'Magician': typeColor = '#3498db'; break;
      case 'Daemon': typeColor = '#e74c3c'; break;
      case 'Undead': typeColor = '#7f8c8d'; break;
      case 'Zombie': typeColor = '#95a5a6'; break;
    }

    // Определяем цвет для здоровья
    let healthColor = '#27ae60';
    if (char.health <= 50 && char.health > 15) healthColor = '#f39c12';
    if (char.health <= 15) healthColor = '#e74c3c';

    card.innerHTML = `
      <div style="font-size: 18px; font-weight: bold; color: #2c3e50; margin-bottom: 5px;">
        ${char.name}
      </div>
      <div style="display: inline-block; padding: 3px 8px; border-radius: 4px; font-size: 12px; font-weight: bold; background: ${typeColor}; color: white; margin-bottom: 10px;">
        ${char.type}
      </div>
      <div style="height: 10px; background: #ecf0f1; border-radius: 5px; overflow: hidden; margin: 10px 0;">
        <div style="height: 100%; width: ${char.health}%; background: ${healthColor};"></div>
      </div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 10px;">
        <div style="background: white; padding: 5px; border-radius: 4px; text-align: center;">
          <div style="font-size: 11px; color: #7f8c8d;">Уровень</div>
          <div style="font-size: 16px; font-weight: bold; color: #2c3e50;">${char.level}</div>
        </div>
        <div style="background: white; padding: 5px; border-radius: 4px; text-align: center;">
          <div style="font-size: 11px; color: #7f8c8d;">Атака</div>
          <div style="font-size: 16px; font-weight: bold; color: #2c3e50;">${char.attack}</div>
        </div>
        <div style="background: white; padding: 5px; border-radius: 4px; text-align: center;">
          <div style="font-size: 11px; color: #7f8c8d;">Защита</div>
          <div style="font-size: 16px; font-weight: bold; color: #2c3e50;">${char.defence}</div>
        </div>
        <div style="background: white; padding: 5px; border-radius: 4px; text-align: center;">
          <div style="font-size: 11px; color: #7f8c8d;">Здоровье</div>
          <div style="font-size: 16px; font-weight: bold; color: #2c3e50;">${Math.round(char.health)}%</div>
        </div>
      </div>
    `;

    app.appendChild(card);
  });
}

// Выводим в консоль
console.log('Созданные персонажи:', characters);
