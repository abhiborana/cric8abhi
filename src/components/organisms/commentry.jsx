"use client";

import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import RenderBall from "../atoms/render-ball";
import { Button } from "../ui/button";
import { Skeleton } from "../ui/skeleton";

// Use hardcoded crickapi URL for commentary as requested
const BALL_FEEDS_URL =
  "https://content.crickapi.com/commentary/v2/getBallFeeds";

/**
 * Ball badge for commentary rows.
 * `b` field: "0", "1"..., "4", "6", "W", "WD"
 */
const ComBall = ({ b, isWicket }) => {
  const base =
    "inline-flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-bold border";
  const val = String(b || "").toUpperCase();
  if (isWicket || val === "W")
    return (
      <span className={cn(base, "border-red-600 bg-red-950 text-red-400")}>
        W
      </span>
    );
  if (val === "6")
    return (
      <span
        className={cn(base, "border-violet-500 bg-violet-950 text-violet-300")}
      >
        6
      </span>
    );
  if (val === "4")
    return (
      <span
        className={cn(base, "border-amber-500 bg-amber-950 text-amber-300")}
      >
        4
      </span>
    );
  if (val === "0" || val === "")
    return (
      <span
        className={cn(
          base,
          "border-neutral-700 bg-neutral-900 text-neutral-600",
        )}
      >
        ·
      </span>
    );
  return (
    <span className={cn(base, "border-green-700 bg-green-950 text-green-300")}>
      {val}
    </span>
  );
};

/**
 * Commentary — fetches crex ball feeds for a match and renders ball-by-ball commentary.
 * API: https://content.crickapi.com/commentary/v1/getBallFeeds
 *      POST { mfkey: matchId, sh: 1, inning: 1, nt: 0 }
 */
const Commentary = ({ matchId }) => {
  const [balls, setBalls] = useState([]);
  const [lastDocId, setLastDocId] = useState(null);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);

  const loadCommentary = async ({ cursor = null, append = false } = {}) => {
    if (!append) {
      setLoading(true);
      setError(null);
    } else {
      setLoadingMore(true);
    }

    try {
      const response = await fetch(BALL_FEEDS_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          matchKey: matchId,
          lastDocId: cursor,
          filters: {},
        }),
      });

      const data = await response.json();
      const nextBalls = Array.isArray(data)
        ? data
        : Array.isArray(data?.data)
          ? data.data
          : Array.isArray(data?.balls)
            ? data.balls
            : [];

      const nextCursor =
        data?.lastDocId ??
        data?.nextLastDocId ??
        nextBalls.at(-1)?.lastDocId ??
        null;

      setBalls((currentBalls) =>
        append ? [...currentBalls, ...nextBalls] : nextBalls,
      );
      setLastDocId(nextCursor);
      setHasMore(Boolean(nextCursor) && nextBalls.length > 0);
    } catch (e) {
      setError("Failed to load commentary");
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    setBalls([]);
    setLastDocId(null);
    setHasMore(false);
    loadCommentary();
  }, [matchId]);

  if (loading) {
    return (
      <div className="flex flex-col gap-4 p-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex gap-3">
            <Skeleton className="size-8 shrink-0 rounded-full " />
            <Skeleton className="flex flex-1 flex-col gap-2">
              <Skeleton className="h-3 w-1/4 rounded " />
              <Skeleton className="h-4 w-full rounded " />
            </Skeleton>
          </div>
        ))}
      </div>
    );
  }

  if (error || !balls.length) {
    return (
      <div className="flex h-24 items-center justify-center text-sm">
        {error || "No commentary available"}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1 p-3">
      {balls.map((item, index) => {
        const type = item.type;

        // Ball delivery
        if (type === "b") {
          const isWicket =
            item.fv === 16 || String(item.b).toUpperCase() === "W";
          const isFour = String(item.b) === "4";
          const isSix = String(item.b) === "6";
          return (
            <div
              key={item.id || index}
              className={cn(
                "flex gap-3 rounded-xl border p-3",
                isWicket
                  ? "border-red-900/50 bg-red-950/20"
                  : isSix
                    ? "border-yellow-900/40 bg-yellow-950/10"
                    : isFour
                      ? "border-green-900/40 bg-green-950/10"
                      : "border-neutral-800/50 bg-transparent",
              )}
            >
              <div className="flex shrink-0 flex-col items-center gap-1">
                <RenderBall ball={item.b} />
                <span className="text-[9px] text-neutral-600">{item.o}</span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="mb-0.5 text-[10px] font-medium">{item.c1}</p>
                <p
                  className="text-xs leading-relaxed"
                  dangerouslySetInnerHTML={{
                    __html: item.c2 || "",
                  }}
                />
                {item.s && (
                  <span className="mt-1 inline-block text-[10px]">
                    Score: {item.s}
                  </span>
                )}
              </div>
            </div>
          );
        }

        // Wicket card (type=w)
        if (type === "w") {
          return (
            <div
              key={item.id || index}
              className="flex gap-3 rounded-xl border p-3 bg-red-950/10 border-red-900/50"
            >
              <RenderBall ball="W" />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium">
                  {item.player_fullname} — {item.wicketDesc}
                </p>
                <p className="text-[11px]">
                  {item.r} runs off {item.b} balls
                </p>
                {item.c && (
                  <p
                    className="mt-1 text-xs"
                    dangerouslySetInnerHTML={{
                      __html: item.c,
                    }}
                  />
                )}
              </div>
            </div>
          );
        }

        // Player stat card (type=ps)
        if (type === "ps") {
          return (
            <div
              key={item.id || index}
              className="flex items-center gap-3 rounded-xl border p-3"
            >
              {item.url && (
                <div className="relative size-10 shrink-0 overflow-hidden rounded-full border">
                  <img
                    src={item.url}
                    alt={item.n}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
              <div>
                <p className="text-sm font-medium">{item.n} comes in</p>
                <p className="text-[10px]">
                  Avg {item.avg?.toFixed(1)} · SR {item.sr?.toFixed(1)} ·{" "}
                  {item.match} Tests
                </p>
              </div>
            </div>
          );
        }

        // Text commentary (type=t)
        if (type === "t" && item.c) {
          return (
            <p
              key={item.id || index}
              className="px-1 text-sm italic"
              dangerouslySetInnerHTML={{ __html: item.c }}
            />
          );
        }

        // Over summary (type=o)
        if (type === "o") {
          return (
            <div key={item.id || index} className="my-2 rounded-xl border p-3">
              <div className="mb-2 flex items-center justify-between border-b pb-2">
                <span className="text-[10px] font-bold uppercase tracking-widest">
                  End of Over {item.o}
                </span>
                <span className="font-mono text-[11px] font-medium">
                  {item.runs} Runs
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="flex flex-col gap-1">
                  {item.p1 && (
                    <div className="flex justify-between">
                      <span className="truncate pr-2">{item.p1}</span>
                      <span className="shrink-0 font-mono text-[10px]">
                        {item.s1}
                      </span>
                    </div>
                  )}
                  {item.p2 && (
                    <div className="flex justify-between">
                      <span className="truncate pr-2">{item.p2}</span>
                      <span className="shrink-0 font-mono text-[10px]">
                        {item.s2}
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex flex-col items-end gap-1 border-l pl-4">
                  <span className="">{item.bowler}</span>
                  <div className="flex gap-1 overflow-x-auto text-[10px] scrollbar-hide">
                    {(item.rb || "").split(".").map((b, i) => {
                      if (!b) return null;
                      return <RenderBall key={i} ball={b} />;
                    })}
                  </div>
                </div>
              </div>
            </div>
          );
        }

        return null;
      })}
      {hasMore && (
        <div className="pt-3">
          <Button
            type="button"
            variant="outline"
            className="w-full"
            disabled={loadingMore}
            onClick={() => loadCommentary({ cursor: lastDocId, append: true })}
          >
            {loadingMore ? "Loading more..." : "Load more commentary"}
          </Button>
        </div>
      )}
    </div>
  );
};

export default Commentary;
