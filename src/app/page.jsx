import { getLiveMatches } from "@/actions";
import AutoRefresher from "@/components/atoms/auto-refresher";
import RenderOdds from "@/components/atoms/render-odds";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Item,
  ItemContent,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { getStatusClassName } from "@/lib/classHelpers";
import { getTossUpdate } from "@/lib/crex";
import { formatNumber, getMatchState, keyToValue } from "@/lib/helpers";
import { cn } from "@/lib/utils";
import { formatDate, formatDistanceToNow, isPast, isToday } from "date-fns";
import Link from "next/link";

function parseScore(score) {
  if (!score) return null;

  const declared = score.startsWith("!");

  const cleaned = declared ? score.slice(1) : score;

  const [runsWkts, oversRaw] = cleaned.split("(");

  return {
    declared,
    runsWkts: runsWkts.replace("/", "-"),
    overs: oversRaw?.replace(")", ""),
  };
}

function getTeamInnings(match) {
  const innings = [];

  const mapping = [
    { key: "j", team: match.b },
    { key: "k", team: match.c },
    { key: "l", team: match.b },
    { key: "m", team: match.c },
  ];

  const isFollowOn =
    match.fo === "Test" &&
    match.j?.startsWith("!") &&
    match.res?.toLowerCase().includes("innings");

  if (isFollowOn) {
    mapping[2].team = match.c;
    mapping[3].team = match.b;
  }

  for (const item of mapping) {
    if (!match[item.key]) continue;

    innings.push({
      key: item.key,
      team: item.team,
      score: parseScore(match[item.key]),
    });
  }

  return innings;
}

function getTeamScore(match, teamId) {
  const innings = getTeamInnings(match);

  const teamInnings = innings.filter((inning) => inning.team === teamId);

  if (!teamInnings.length) return null;

  return teamInnings
    .map((inning) => {
      if (!inning.score) return null;

      return `${inning.score.runsWkts}${inning.score.declared ? " d" : ""}`;
    })
    .filter(Boolean)
    .join(" & ");
}

function getTeamOvers(match, teamId) {
  const innings = getTeamInnings(match);

  const activeInning = innings.find(
    (inning) => inning.team === teamId && inning.score?.overs,
  );

  return activeInning?.score?.overs;
}

function getBattingTeam(match) {
  if (!match.i || match.n1 === 1) return null;

  const innings = Number(match.oi || match.i);

  // Test matches
  if (match.fo === "Test") {
    const isFollowOn =
      match.j?.startsWith("!") && match.res?.toLowerCase().includes("innings");

    if (isFollowOn) {
      return innings === 1 || innings === 4 ? match.b : match.c;
    }

    return innings % 2 ? match.b : match.c;
  }

  // Limited overs
  return innings === 1 ? match.b : match.c;
}

export default async function Home({ searchParams }) {
  const { s } = await searchParams;

  const liveMatches = await getLiveMatches();

  const series = [...new Set(liveMatches.map((m) => m.q))].map((q) => ({
    key: q,
    name: keyToValue(q, "s", "name"),
  }));

  return (
    <main className="flex flex-col gap-4">
      <AutoRefresher isActive={liveMatches.length} intervalMs={5000} />
      <div className="flex overflow-x-auto scroll-smooth snap-x gap-4 p-4">
        <Link key="all" href={`?`} scroll={false}>
          <Badge variant="secondary" className="snap-center">
            All
          </Badge>
        </Link>

        {series.map((seriesItem) => (
          <Link
            key={seriesItem.key}
            href={`?s=${seriesItem.key}`}
            scroll={false}
          >
            <Badge
              variant={seriesItem.key === s ? "default" : "secondary"}
              className="snap-center"
            >
              {seriesItem.name}
            </Badge>
          </Link>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-4">
        {liveMatches
          .filter((match) => (s ? match.q === s : true))
          .map((match) => {
            const battingTeam = getBattingTeam(match);

            return (
              <Link
                key={match.matchKey}
                href={`cricket-live-score/${keyToValue(
                  match.c,
                  "t",
                  "short",
                )}-vs-${keyToValue(
                  match.b,
                  "t",
                  "short",
                )}-${formatNumber(match.e)}-${match.fo}-${keyToValue(
                  match.q,
                  "s",
                  "name",
                )}-match-updates-${match.matchKey}`
                  .replaceAll(" ", "-")
                  .toLowerCase()}
              >
                <Card className="shrink-0 w-full flex-1 h-full gap-0 py-0">
                  <CardHeader className="bg-muted/50 border-b pt-2 pb-2 h-fit gap-0 md:gap-1">
                    <CardTitle className="text-sm hidden md:block">
                      {getMatchState(match.d, match.n) === "live" && (
                        <Badge
                          variant="destructive"
                          className="animate-pulse mr-2"
                        >
                          <span className="size-2 rounded-full bg-red-500" />
                          Live
                        </Badge>
                      )}

                      {keyToValue(match.q, "s", "short")}
                    </CardTitle>

                    <CardDescription className="line-clamp-1 text-xs">
                      {formatNumber(match.e)} {match.fo} |{" "}
                      {keyToValue(match.v, "v", "name")}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="px-0">
                    <div className="flex justify-between">
                      <ItemGroup className="gap-0 flex-1">
                        {["b", "c"].map((teamKey) => {
                          const teamId = match[teamKey];

                          const score = getTeamScore(match, teamId);

                          const overs = getTeamOvers(match, teamId);

                          return (
                            <Item key={teamKey}>
                              <ItemMedia>
                                <Avatar className="size-11 border-0">
                                  <AvatarImage
                                    unoptimized="true"
                                    src={`${process.env.NEXT_PUBLIC_ASSETS_URL}/Teams/${teamId}.png`}
                                    className="object-fill"
                                  />

                                  <AvatarFallback>
                                    {keyToValue(teamId, "t", "short")}
                                  </AvatarFallback>
                                </Avatar>
                              </ItemMedia>

                              <ItemContent>
                                <ItemTitle className="flex items-center gap-2">
                                  <span>
                                    {keyToValue(
                                      teamId,
                                      "t",
                                      match.a?.startsWith("&")
                                        ? "name"
                                        : "short",
                                    )}
                                  </span>

                                  {score ? (
                                    <span className="font-semibold">
                                      {score}
                                    </span>
                                  ) : null}

                                  {overs ? (
                                    <span className="text-muted-foreground text-sm">
                                      {overs}
                                    </span>
                                  ) : null}

                                  {battingTeam === teamId ? (
                                    <span>🏏</span>
                                  ) : null}
                                </ItemTitle>
                              </ItemContent>
                            </Item>
                          );
                        })}
                      </ItemGroup>

                      {!isPast(match.ti) ? (
                        <div className="flex items-center justify-center text-center text-balance text-sm font-medium pr-4 max-w-1/3">
                          {isToday(match.ti)
                            ? `Starting ${formatDistanceToNow(match.ti, {
                                addSuffix: true,
                              })}`
                            : formatDate(match.ti, "d MMM, p")}
                        </div>
                      ) : null}
                    </div>
                  </CardContent>

                  <CardFooter
                    className={cn(
                      "mt-auto py-2 flex items-center justify-between gap-2",
                      getStatusClassName(match.res),
                    )}
                  >
                    <div className="line-clamp-1">
                      {match.res
                        ? !match.a || match.a.startsWith("&")
                          ? match.res
                          : getTossUpdate(
                              match.a,
                              keyToValue(match.b, "t", "short"),
                              keyToValue(match.c, "t", "short"),
                            )
                        : match.a
                          ? getTossUpdate(
                              match.a,
                              keyToValue(match.b, "t", "short"),
                              keyToValue(match.c, "t", "short"),
                            )
                          : "Yet to start"}
                    </div>

                    {match.flb && !match.res ? (
                      <RenderOdds str={match.flb} />
                    ) : null}
                  </CardFooter>
                </Card>
              </Link>
            );
          })}
      </div>
    </main>
  );
}
