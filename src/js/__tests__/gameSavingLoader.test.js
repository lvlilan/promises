import GameSavingLoader from '../gameSavingLoader';
import GameSaving from '../gameSaving';

describe('GameSavingLoader', () => {
  test('load возвращает Promise', () => {
    const result = GameSavingLoader.load();
    expect(result).toBeInstanceOf(Promise);
  });

  test('load возвращает объект GameSaving с правильными полями', async () => {
    const saving = await GameSavingLoader.load();
    expect(saving).toBeInstanceOf(GameSaving);
    expect(saving.id).toBe(9);
    expect(saving.created).toBe(1546300800);
    expect(saving.userInfo).toEqual({
      id: 1,
      name: 'Hitman',
      level: 10,
      points: 2000,
    });
  });
});
