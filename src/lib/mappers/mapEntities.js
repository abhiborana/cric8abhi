import { db } from "../db/dexie";

export async function mapEntities(zxc = {}) {
  const operations = [];

  if (zxc.p) {
    operations.push(
      db.players.bulkPut(
        Object.entries(zxc.p).map(([id, value]) => ({
          id,
          ...value,
        })),
      ),
    );
  }

  if (zxc.t) {
    operations.push(
      db.teams.bulkPut(
        Object.entries(zxc.t).map(([id, value]) => ({
          id,
          ...value,
        })),
      ),
    );
  }

  if (zxc.s) {
    operations.push(
      db.series.bulkPut(
        Object.entries(zxc.s).map(([id, value]) => ({
          id,
          ...value,
        })),
      ),
    );
  }

  if (zxc.v) {
    operations.push(
      db.venues.bulkPut(
        Object.entries(zxc.v).map(([id, value]) => ({
          id,
          ...value,
        })),
      ),
    );
  }

  if (zxc.u) {
    operations.push(
      db.u.bulkPut(
        Object.entries(zxc.u).map(([id, value]) => ({
          id,
          ...value,
        })),
      ),
    );
  }

  await Promise.all(operations);
}
