import * as migration_20261230_100229_init from './20261230_100229_init';

export const migrations = [
  {
    up: migration_20261230_100229_init.up,
    down: migration_20261230_100229_init.down,
    name: '20261230_100229_init'
  },
];
