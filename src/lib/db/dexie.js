import Dexie from "dexie";

class CricDB extends Dexie {
  constructor() {
    super("cric8abhi");

    this.version(1).stores({
      players: "id, name, teamId",
      teams: "id, name, shortName",
      series: "id, name",
      venues: "id, name",
      matches: "id, status",
      u: "id",
    });
  }
}

export const db = new CricDB();
