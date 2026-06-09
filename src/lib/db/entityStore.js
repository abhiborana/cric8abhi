import { db } from "./dexie";

export const entityStore = {
  async getPlayer(id) {
    return db.players.get(id);
  },

  async getTeam(id) {
    return db.teams.get(id);
  },

  async getSeries(id) {
    return db.series.get(id);
  },

  async getVenue(id) {
    return db.venues.get(id);
  },

  async bulkGetTeams(ids = []) {
    return db.teams.bulkGet(ids);
  },

  async clearAll() {
    return db.delete();
  },
};
