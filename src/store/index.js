import { create } from "zustand";
import { devtools, redux } from "zustand/middleware";
import { reducer } from "./reducer";

export const initialState = {
  loading: false,
  error: null,
  user: null,
  players: [],
  teams: [],
  series: [],
  venues: [],
  favTeams: [],
  favSeries: [],
};

const useCricketStore = create(
  devtools(redux(reducer, initialState), {
    name: "useCricketStore",
    enabled:
      (typeof window !== "undefined" &&
        Boolean(window["__REDUX_DEVTOOLS_EXTENSION_COMPOSE__"])) ||
      process.env.VERCEL_ENV !== "production",
  }),
);

export default useCricketStore;
