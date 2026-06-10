"use server";

import { objectToArray } from "@/lib/helpers";

export const getLiveMatches = async () => {
  const res = await fetch(`${process.env.API_URL}/v3/getLiveMatches`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  }).then((res) => res.json());

  return objectToArray(res, "matchKey").sort((a, b) => a.f - b.f);
};

export const getIV4 = async ({ matchKey }) => {
  const res = await fetch(`${process.env.API_URL}/v3/getIV4?key=${matchKey}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  }).then((res) => res.json());

  return res;
};

export const getSV3 = async ({ matchKey }) => {
  const res = await fetch(
    `${process.env.API_URL}/v3/getSV3?key=${matchKey.toUpperCase()}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    },
  ).then((res) => res.json());

  return res;
};

export const getBallFeeds = async ({
  filters = {},
  lastDocId = null,
  matchKey,
}) => {
  const res = await fetch(
    `https://content.crickapi.com/commentary/v1/getBallFeeds`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        matchKey,
        filters,
        lastDocId,
      }),
    },
  ).then((res) => res.json());

  return res;
};

export const getPreLiveStats = async ({
  format,
  ft,
  mf,
  mfKey,
  sf,
  t1f,
  t2f,
  vf,
}) => {
  const res = await fetch(`https://stats.crickapi.com/live/getPreLiveStats`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      format,
      ft,
      mf,
      mfKey,
      sf,
      t1f,
      t2f,
      vf,
    }),
  }).then((res) => res.json());

  return res;
};

export const getHomeMapData = async ({
  lc = "en",
  p = [],
  s = [],
  t = [],
  v = [],
  u = [],
}) => {
  const res = await fetch(`https://oc.crickapi.com/mapping/getHomeMapData`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      lc,
      p,
      s,
      t,
      v,
      u,
    }),
  }).then((res) => res.json());

  return res;
};
