import { db } from "../dexie";

export const teamsRepo = {
  async getById(id) {
    return db.teams.get(id);
  },

  async getAll() {
    return db.teams.toArray();
  },

  async saveBulk(data = []) {
    return db.teams.bulkPut(data);
  },

  async remove(id) {
    return db.teams.delete(id);
  },
};
