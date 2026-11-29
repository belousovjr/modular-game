import { DEFAULT_NPC_POPULATION } from '../src/modules/npcs/headless.ts';

export function roomPopulation(env: NodeJS.ProcessEnv, roomId: string, world: string) {
  const value = env.GAME_NPC_POPULATION;
  const renderCpu = Number(env.RENDER_CPU_COUNT);
  const limited = value === undefined && env.RENDER === 'true' && renderCpu > 0 && renderCpu <= 0.1;
  const override = value === undefined ? undefined : Number(value);
  if (override !== undefined && (!value?.trim() || !Number.isInteger(override) || override < 0 || override > DEFAULT_NPC_POPULATION)) {
    throw new Error(`GAME_NPC_POPULATION must be an integer from 0 to ${DEFAULT_NPC_POPULATION}.`);
  }
  return { population: limited ? 24 : override, checkpoint: limited ? `${roomId}/render-free-npcs/${world}` : `${roomId}/${world}` };
}
