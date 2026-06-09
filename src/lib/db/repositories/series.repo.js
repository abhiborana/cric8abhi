import { db } from "../dexie";

export const seriesRepo = {
  async getById(id) {
    return db.series.get(id);
  },

  async getAll() {
    return db.series.toArray();
  },

  async saveBulk(data = []) {
    return db.series.bulkPut(data);
  },

  async remove(id) {
    return db.series.delete(id);
  },
};
