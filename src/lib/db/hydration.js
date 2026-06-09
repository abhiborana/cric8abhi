import { db } from "./dexie";

export async function hydrateEntities() {
  const [teams, players] = await Promise.all([
    db.teams.toArray(),
    db.players.toArray(),
  ]);

  return {
    teams,
    players,
  };
}
