import Character from '../js/Character';
import Bowman from '../js/Bowman';
import Swordsman from '../js/Swordsman';
import Magician from '../js/Magician';
import Daemon from '../js/Daemon';
import Undead from '../js/Undead';
import Zombie from '../js/Zombie';

describe('Проверка класса Character', () => {
  test('Должен создавать корректный объект', () => {
    const character = new Character('Тест', 'Bowman');
    expect(character).toEqual({
      name: 'Тест',
      type: 'Bowman',
      health: 100,
      level: 1,
      attack: undefined,
      defence: undefined
    });
  });

  test('Должен выбрасывать ошибку при коротком имени', () => {
    expect(() => new Character('A', 'Bowman')).toThrow('Имя должно быть строкой от 2 до 10 символов');
  });

  test('Должен выбрасывать ошибку при длинном имени', () => {
    expect(() => new Character('СлишкомДлинноеИмя', 'Bowman')).toThrow('Имя должно быть строкой от 2 до 10 символов');
  });

  test('Должен выбрасывать ошибку при неверном типе', () => {
    expect(() => new Character('Тест', 'Invalid')).toThrow('Неверный тип персонажа');
  });

  test('Должен выбрасывать ошибку при имени не строке', () => {
    expect(() => new Character(123, 'Bowman')).toThrow('Имя должно быть строкой от 2 до 10 символов');
  });
});

describe('Проверка метода levelUp', () => {
  test('Должен повышать уровень Bowman', () => {
    const bowman = new Bowman('Леголас');
    bowman.levelUp();

    expect(bowman.level).toBe(2);
    expect(bowman.attack).toBe(30);
    expect(bowman.defence).toBe(30);
    expect(bowman.health).toBe(100);
  });

  test('Должен повышать уровень Swordsman', () => {
    const swordsman = new Swordsman('Мечник');
    swordsman.levelUp();

    expect(swordsman.level).toBe(2);
    expect(swordsman.attack).toBe(48);
    expect(swordsman.defence).toBe(12);
    expect(swordsman.health).toBe(100);
  });

  test('Должен выбрасывать ошибку при health = 0', () => {
    const zombie = new Zombie('Мертвец');
    zombie.health = 0;
    expect(() => zombie.levelUp()).toThrow('Нельзя повысить уровень умершего');
  });

  test('Должен выбрасывать ошибку при health < 0', () => {
    const undead = new Undead('Призрак');
    undead.health = -10;
    expect(() => undead.levelUp()).toThrow('Нельзя повысить уровень умершего');
  });
});

describe('Проверка метода damage', () => {
  test('Должен наносить урон Bowman', () => {
    const bowman = new Bowman('Лучник');
    bowman.damage(50);
    expect(bowman.health).toBeCloseTo(62.5);
  });

  test('Должен наносить урон Swordsman', () => {
    const swordsman = new Swordsman('Мечник');
    swordsman.damage(50);
    expect(swordsman.health).toBe(55);
  });

  test('Должен наносить урон Magician', () => {
    const magician = new Magician('Маг');
    magician.damage(50);
    expect(magician.health).toBe(70);
  });

  test('Здоровье не должно быть отрицательным', () => {
    const daemon = new Daemon('Демон');
    daemon.damage(200);
    expect(daemon.health).toBe(0);
  });

  test('При health = 0 урон не наносится', () => {
    const undead = new Undead('Нежить');
    undead.health = 0;
    undead.damage(50);
    expect(undead.health).toBe(0);
  });
});

describe('Проверка создания всех типов персонажей', () => {
  test('Создание Bowman', () => {
    const bowman = new Bowman('Лучник');
    expect(bowman.type).toBe('Bowman');
    expect(bowman.attack).toBe(25);
    expect(bowman.defence).toBe(25);
  });

  test('Создание Swordsman', () => {
    const swordsman = new Swordsman('Мечник');
    expect(swordsman.type).toBe('Swordsman');
    expect(swordsman.attack).toBe(40);
    expect(swordsman.defence).toBe(10);
  });

  test('Создание Magician', () => {
    const magician = new Magician('Маг');
    expect(magician.type).toBe('Magician');
    expect(magician.attack).toBe(10);
    expect(magician.defence).toBe(40);
  });

  test('Создание Daemon', () => {
    const daemon = new Daemon('Демон');
    expect(daemon.type).toBe('Daemon');
    expect(daemon.attack).toBe(10);
    expect(daemon.defence).toBe(40);
  });

  test('Создание Undead', () => {
    const undead = new Undead('Нежить');
    expect(undead.type).toBe('Undead');
    expect(undead.attack).toBe(25);
    expect(undead.defence).toBe(25);
  });

  test('Создание Zombie', () => {
    const zombie = new Zombie('Зомби');
    expect(zombie.type).toBe('Zombie');
    expect(zombie.attack).toBe(40);
    expect(zombie.defence).toBe(10);
  });
});
