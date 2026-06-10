import { cn } from "@/lib/utils";

const RenderBall = ({ ball }) => {
  const isWicket = ball === "W";
  const isExtra = ["wd", "nb", "lb", "b"].includes(ball);
  const isFour = ball.includes("4");
  const isSix = ball.includes("6");

  return (
    <span
      className={cn(
        "font-bold shrink-0 size-10 inline-flex items-center justify-center overflow-hidden rounded-full border",
        isExtra ? "bg-neutral-200 text-black border-neutral-400" : "",
        isWicket ? "bg-red-500 text-white border-red-500" : "",
        isFour ? "bg-green-500 text-white border-green-500" : "",
        isSix ? "bg-yellow-500 text-white border-yellow-500" : "",
      )}
    >
      {ball}
    </span>
  );
};

export default RenderBall;
