import read from './reader';
import json from './parser';
import GameSaving from './gameSaving';

export default class GameSavingLoader {
  static load() {
    return read()
      .then((buffer) => json(buffer))
      .then((str) => {
        const data = JSON.parse(str);
        return new GameSaving(data);
      });
  }
}
