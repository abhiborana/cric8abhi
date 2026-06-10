import { getStatusClassName } from "@/lib/classHelpers";
import { cn } from "@/lib/utils";

const STATUS = {
  "^0": "Bowled",
  "^1": "Out",
  "^2": "Caught",
  "^3": "Out",
  "^4": "Out",
  "^5": "LBW",
  "^6": "Out",
  "^7": "Out",
  "^8": "Out",
  "^9": "Out",
  fh: "Free Hit",
  nb: "No Ball",
  wd: "Wide",
  b: "Bye",
  lb: "Leg Bye",
  ruka: "Ruka",
  B: "Ball",
  o: "Over",
};

const LiveBall = ({ ball = 0 }) => {
  return (
    <div className="p-4">
      <div
        className={cn(
          "text-2xl text-center aspect-video w-32 border inline-flex items-center justify-center rounded-md font-bold",
          getStatusClassName(ball),
        )}
      >
        {STATUS[ball] ?? ball}
      </div>
    </div>
  );
};

export default LiveBall;
