import { keyToValue } from "@/lib/helpers";

const RenderOdds = ({ str = "" }) => {
  const [t, l, b] = str.split("|");
  if (!t || !l || !b) return null;
  const team = keyToValue(t, "t", "short") || t;

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-semibold text-primary">⚡{team}</span>
      <span className="size-9 rounded-md bg-red-100 border border-red-500 text-red-900 font-bold flex items-center justify-center text-center text-balance overflow-hidden">
        {l}
      </span>
      <span className="size-9 rounded-md bg-green-100 border border-green-500 text-green-900 font-bold flex items-center justify-center text-center text-balance overflow-hidden">
        {b}
      </span>
    </div>
  );
};

export default RenderOdds;
