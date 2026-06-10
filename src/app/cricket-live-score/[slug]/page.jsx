import { getIV4, getSV3 } from "@/actions";
import AutoRefresher from "@/components/atoms/auto-refresher";
import LiveBall from "@/components/atoms/live-ball";
import RenderBall from "@/components/atoms/render-ball";
import Commentary from "@/components/organisms/commentry";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Item, ItemContent } from "@/components/ui/item";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getStatusClassName } from "@/lib/classHelpers";
import { getMatchState, getScoreString, keyToValue } from "@/lib/helpers";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return {
    title:
      slug
        .replaceAll("-", " ")
        .split(" ")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ") + " - Live Score, Commentary, Match Details",
  };
}

const LiveScore = async ({ params }) => {
  const { slug } = await params;
  const matchKey = slug.split("-").pop();

  const sv3 = await getSV3({ matchKey });
  const iv4 = await getIV4({ matchKey });

  const [teamA, teamB] = sv3.a.split(".");

  const latestInnings = sv3.K ? 4 : sv3.J ? 3 : sv3.k ? 2 : 1;

  // Match state
  const d = parseInt(sv3.D !== undefined ? sv3.D : sv3.d, 10);
  const n = parseInt(sv3.N !== undefined ? sv3.N : sv3.n, 10);
  let state = getMatchState(d, n);
  const isActive = !!(
    state === "live" ||
    (state === "upcoming" && (sv3.A || (sv3.rb && sv3.rb.length > 0) || sv3.x))
  );

  // Fallback if D/N are missing or getMatchState doesn't return properly:
  // If we have current/recent balls or batters, it's at least "live" or "completed"

  const ScoreRender = (score, team) => (
    <div className="flex items-center justify-between">
      <span className="text-sm text-muted-foreground">
        {keyToValue(team, "t", "name")}
      </span>
      <span className="text-sm font-medium tabular-nums">
        {getScoreString(score)}
      </span>
    </div>
  );

  return (
    <div className="p-4 flex flex-col justify-center items-center gap-4">
      <AutoRefresher
        isActive={!!(state === "live" || isActive)}
        intervalMs={5000}
      />
      <Card className={"w-full container"}>
        <div className="flex">
          <CardHeader className="flex-1">
            <CardDescription>{keyToValue(teamB, "t", "name")}</CardDescription>
            <CardTitle className="text-4xl tabular-nums">
              {getScoreString(sv3.K ?? sv3.J ?? sv3.k ?? sv3.j ?? "-")}
            </CardTitle>
            {(state === "live" || isActive) && (
              <Badge variant="outline" className="animate-pulse">
                <span className="size-2 rounded-full bg-red-500" />
                Live
              </Badge>
            )}
          </CardHeader>
          {(state === "live" || isActive) && <LiveBall ball={sv3.B} />}
        </div>
        <CardContent className="flex flex-1 flex-col justify-end">
          <Item variant="muted" className="flex-col items-stretch">
            <ItemContent className="gap-3 overflow-hidden w-full">
              {sv3.J && sv3.K && ScoreRender(sv3.J, teamA)}
              {sv3.k && sv3.j && ScoreRender(sv3.k, teamB)}
              {sv3.j && sv3.k && ScoreRender(sv3.j, teamA)}
              <Separator />
              <div className="flex items-center justify-start snap-x gap-4 overflow-x-auto max-w-full">
                {sv3.l &&
                  sv3.m &&
                  sv3.n &&
                  ["l", "m", "n"]
                    ?.map((ov) => sv3?.[ov]?.split(":"))
                    ?.map((el) => {
                      if (!el) return null;
                      const [over, ballsArr] = el;
                      return (
                        <div
                          className="flex items-center gap-1 shrink-0 snap-end"
                          key={`over-${over}`}
                        >
                          <span>Ov {over}</span>
                          {ballsArr?.split(".")?.map((ball, index) => (
                            <RenderBall key={`ball-${index}`} ball={ball} />
                          ))}
                        </div>
                      );
                    })}

                <div className="flex items-center gap-1 shrink-0 snap-end">
                  <span>Ov</span>
                  {sv3.A &&
                    sv3.A.split(".").map((ball, index) => (
                      <RenderBall key={`ball-${index}`} ball={ball} />
                    ))}
                </div>
              </div>
            </ItemContent>
          </Item>
        </CardContent>
        <CardFooter>
          <CardDescription className={getStatusClassName(sv3.B)}>
            {sv3.B}
          </CardDescription>
        </CardFooter>
      </Card>
      <Tabs
        defaultValue={isActive ? "live" : "scorecard"}
        className="w-full container"
      >
        <TabsList>
          <TabsTrigger value="live">Live</TabsTrigger>
          <TabsTrigger value="scorecard">Scorecard</TabsTrigger>
          <TabsTrigger value="commentary">Commentary</TabsTrigger>
          <TabsTrigger value="info">Info</TabsTrigger>
        </TabsList>
        <TabsContent value="commentary" className="">
          <Commentary matchId={matchKey.toUpperCase()} />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default LiveScore;
