import assert from 'node:assert/strict';
import { test } from 'node:test';
import { roomPopulation } from '../server/room-population.ts';

test('Render Free defaults to a small population with its own checkpoint', () => {
  const free = { RENDER: 'true', RENDER_CPU_COUNT: '0.1' };
  assert.deepEqual(roomPopulation(free, 'local', 'city/1'), {
    population: 24, checkpoint: 'local/render-free-npcs/city/1',
  });
  for (const env of [{}, { ...free, RENDER_CPU_COUNT: '0.5' }]) {
    assert.deepEqual(roomPopulation(env, 'local', 'city/1'), {
      population: undefined, checkpoint: 'local/city/1',
    });
  }
  assert.deepEqual(roomPopulation({ ...free, GAME_NPC_POPULATION: '0' }, 'local', 'city/1'), {
    population: 0, checkpoint: 'local/city/1',
  });
  for (const value of ['', '-1', '1.5', '13901']) {
    assert.throws(() => roomPopulation({ ...free, GAME_NPC_POPULATION: value }, 'local', 'city/1'));
  }
});
