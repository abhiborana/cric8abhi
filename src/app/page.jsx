import { getLiveMatches } from "@/actions";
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
import { formatNumber, getScoreString, keyToValue } from "@/lib/helpers";
import { cn } from "@/lib/utils";
import { formatDate, formatDistanceToNow, isPast, isToday } from "date-fns";
import Link from "next/link";

export default async function Home({ searchParams }) {
  const { s } = await searchParams;
  const liveMatches = await getLiveMatches();
  const series = [...new Set(liveMatches.map((m) => m.q))].map((q) => ({
    key: q,
    name: keyToValue(q, "s", "name"),
  }));

  return (
    <main className="flex flex-col gap-4">
      <div className="flex overflow-x-auto scroll-smooth snap-x gap-4 p-4">
        <Link key="all" href={`?`} scroll={false}>
          <Badge variant="secondary" className={"snap-center"}>
            All
          </Badge>
        </Link>
        {series.map((s) => (
          <Link key={s.key} href={`?s=${s.key}`} scroll={false}>
            <Badge
              variant={s.key === s ? "default" : "secondary"}
              className={"snap-center"}
            >
              {s.name}
            </Badge>
          </Link>
        ))}
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-4">
        {/* https://crex.com/cricket-live-score/afg-vs-ind-1st-odi-afghanistan-tour-of-india-2026-match-updates-10ZD */}
        {liveMatches
          .filter((match) => (s ? match.q === s : true))
          .map((match) => (
            <Link
              key={match.matchKey}
              href={`cricket-live-score/${keyToValue(match.c, "t", "short")}-vs-${keyToValue(match.b, "t", "short")}-${formatNumber(match.e)}-${match.fo}-${keyToValue(match.q, "s", "name")}-match-updates-${match.matchKey}`
                .replaceAll(" ", "-")
                .toLowerCase()}
            >
              <Card className="shrink-0 w-full flex-1 h-full">
                <CardHeader>
                  <CardTitle>{keyToValue(match.q, "s", "short")}</CardTitle>
                  <CardDescription className={"line-clamp-1"}>
                    {formatNumber(match.e)} {match.fo} |{" "}
                    {keyToValue(match.v, "v", "name")}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex">
                    <ItemGroup>
                      <Item>
                        <ItemMedia>
                          <Avatar className="size-10">
                            <AvatarImage
                              unoptimized="true"
                              src={`${process.env.NEXT_PUBLIC_ASSETS_URL}/Teams/${match.b}.png`}
                            />
                            <AvatarFallback>
                              {keyToValue(match.b, "t", "short")}
                            </AvatarFallback>
                          </Avatar>
                        </ItemMedia>
                        <ItemContent>
                          <ItemTitle>
                            {keyToValue(match.b, "t", "short")}{" "}
                            {getScoreString(match.j)}
                          </ItemTitle>
                        </ItemContent>
                      </Item>
                      <Item>
                        <ItemMedia>
                          <Avatar className="size-10">
                            <AvatarImage
                              unoptimized="true"
                              src={`${process.env.NEXT_PUBLIC_ASSETS_URL}/Teams/${match.c}.png`}
                            />
                            <AvatarFallback>
                              {keyToValue(match.c, "t", "short")}
                            </AvatarFallback>
                          </Avatar>
                          <ItemContent>
                            <ItemTitle>
                              {keyToValue(match.c, "t", "short")}{" "}
                              {getScoreString(match.k)}
                            </ItemTitle>
                          </ItemContent>
                        </ItemMedia>
                      </Item>
                    </ItemGroup>
                    <div className="flex items-center justify-center text-center text-balance font-bold">
                      {isPast(match.ti)
                        ? null
                        : isToday(match.ti)
                          ? `Starting ${formatDistanceToNow(match.ti, { addSuffix: true })}`
                          : formatDate(match.ti, "d MMM, p")}
                    </div>
                  </div>
                </CardContent>
                {match.res ? (
                  <CardFooter
                    className={cn("mt-auto", getStatusClassName(match.res))}
                  >
                    {match.res}
                  </CardFooter>
                ) : null}
              </Card>
            </Link>
          ))}
      </div>
    </main>
  );
}
