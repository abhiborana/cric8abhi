import { db } from "../dexie";

export const venuesRepo = {
  async getById(id) {
    return db.venues.get(id);
  },

  async getAll() {
    return db.venues.toArray();
  },

  async saveBulk(data = []) {
    return db.venues.bulkPut(data);
  },

  async remove(id) {
    return db.venues.delete(id);
  },
};
