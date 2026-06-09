import { db } from "../dexie";

export const playersRepo = {
  async getById(id) {
    return db.players.get(id);
  },

  async getAll() {
    return db.players.toArray();
  },

  async saveBulk(data = []) {
    return db.players.bulkPut(data);
  },

  async remove(id) {
    return db.players.delete(id);
  },
};
