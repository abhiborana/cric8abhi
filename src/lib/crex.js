// remap util: convert flat DATA keys into nested entity maps
function remapFlatData(DATA) {
  const entities = {
    t: {},
    p: {},
    s: {},
    v: {},
    u: {},
    countdowns: {},
    timestamps: {},
    flags: {},
  };

  for (const [flatKey, value] of Object.entries(DATA)) {
    // prefix_id_field (e.g. t_170_name, p_72D_name)
    const m = flatKey.match(/^([a-z]+)_([^_]+)_([^_]+)$/i);
    if (m) {
      const [, prefix, id, field] = m;
      if (["t", "p", "s", "v", "u"].includes(prefix)) {
        entities[prefix][id] = entities[prefix][id] || {};
        entities[prefix][id][field] = value;
        continue;
      }
    }

    // countdown keys (e.g. 11EJ_countdown)
    const c = flatKey.match(/^(.+)_countdown$/i);
    if (c) {
      entities.countdowns[c[1]] = value;
      continue;
    }

    // timestamps and flags
    if (
      /timestamp$/i.test(flatKey) ||
      /MapFlag$/i.test(flatKey) ||
      /MapFlag/i.test(flatKey)
    ) {
      entities.timestamps[flatKey] = value;
      continue;
    }

    // fallback keep in flags/top-level bucket
    entities.flags[flatKey] = value;
  }

  return entities;
}

function stripCaret(id = "") {
  return typeof id === "string" ? id.replace(/^\^+/, "") : id;
}

function getDataField(DATA, prefix, id, field) {
  if (!id) return undefined;
  id = stripCaret(String(id));
  return DATA[`${prefix}_${id}_${field}`];
}

function parseColorField(raw) {
  if (!raw || typeof raw !== "string") return { raw };
  const parts = raw.split("-");
  if (parts.length === 2 && /^#/.test(parts[1]))
    return { flag: parts[0], color: parts[1] };
  if (/^#/.test(raw)) return { color: raw };
  return { raw };
}

function parseOdds(flb) {
  // flb looks like "^170|1.01|0" or "^V|2.1|1.97"
  if (!flb || typeof flb !== "string") return null;
  const s = flb.replace(/^\^/, "");
  const [teamId, oddsStr, misc] = s.split("|");
  return {
    teamId: teamId || null,
    odds: oddsStr ? Number(oddsStr) : null,
    raw3: misc ?? null,
  };
}

// remap single match into developer-friendly shape
function remapMatch(match, DATA, entities) {
  const homeId = stripCaret(match.b);
  const awayId = stripCaret(match.c);
  const seriesId = stripCaret(match.q);
  const venueId = stripCaret(match.v);

  const home = {
    id: homeId,
    code: match.b,
    name:
      getDataField(DATA, "t", homeId, "name") ||
      entities.t?.[homeId]?.name ||
      null,
    short:
      getDataField(DATA, "t", homeId, "short") ||
      entities.t?.[homeId]?.short ||
      null,
    colors: {
      uc: parseColorField(
        getDataField(DATA, "t", homeId, "uc") || entities.t?.[homeId]?.uc,
      ),
      dc: parseColorField(
        getDataField(DATA, "t", homeId, "dc") || entities.t?.[homeId]?.dc,
      ),
      cc: parseColorField(
        getDataField(DATA, "t", homeId, "cc") || entities.t?.[homeId]?.cc,
      ),
    },
  };

  const away = {
    id: awayId,
    code: match.c,
    name:
      getDataField(DATA, "t", awayId, "name") ||
      entities.t?.[awayId]?.name ||
      null,
    short:
      getDataField(DATA, "t", awayId, "short") ||
      entities.t?.[awayId]?.short ||
      null,
    colors: {
      uc: parseColorField(
        getDataField(DATA, "t", awayId, "uc") || entities.t?.[awayId]?.uc,
      ),
      dc: parseColorField(
        getDataField(DATA, "t", awayId, "dc") || entities.t?.[awayId]?.dc,
      ),
      cc: parseColorField(
        getDataField(DATA, "t", awayId, "cc") || entities.t?.[awayId]?.cc,
      ),
    },
  };

  return {
    matchKey: match.matchKey,
    format: match.fo,
    oversPerSide: match.gi ?? null,
    statusCode: match.cc ?? null,
    result: match.res ?? null,
    scheduledAt: match.ti ?? null,
    scheduledAtISO: match.ti ? new Date(match.ti).toISOString() : null,
    finishTime: match.finishTime ?? null,
    series: {
      id: seriesId || null,
      name:
        getDataField(DATA, "s", seriesId, "name") ||
        entities.s?.[seriesId]?.name ||
        null,
      short:
        getDataField(DATA, "s", seriesId, "short") ||
        entities.s?.[seriesId]?.short ||
        null,
    },
    venue: {
      id: venueId || null,
      name:
        getDataField(DATA, "v", venueId, "name") ||
        entities.v?.[venueId]?.name ||
        null,
    },
    teams: { home, away },
    scores: {
      home: match.j ?? null,
      away: match.k ?? null,
    },
    odds: parseOdds(match.flb),
    raw: {
      mm: match.mm ?? null,
      wp: match.wp ?? null,
      oi: match.oi ?? null,
      t: match.t ?? null,
      a: match.a ?? null,
      p: match.p ?? null,
      n: match.n ?? null,
    },
  };
}

// top-level remap that returns both mapped entities and remapped matches
export function remapLiveMatches(liveMatches = [], DATA = {}) {
  const entities = remapFlatData(DATA);
  const remappedMatches = (liveMatches || []).map((m) =>
    remapMatch(m, DATA, entities),
  );
  return remappedMatches;
}

export const getTossUpdate = (value, teamA, teamB) => {
  switch (value) {
    case "^0":
      return `${teamA} opt to bat`;
    case "^1":
      return `${teamA} opt to field`;
    case "^2":
      return `${teamB} opt to bat`;
    case "^3":
      return `${teamB} opt to field`;
    case "$q":
      return "Match abandoned";
    default:
      return `Yet to start`;
  }
};
