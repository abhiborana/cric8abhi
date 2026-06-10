import { DATA } from "@/constants";

export const objectToArray = (obj, idKey = "id") => {
  if (!obj) return [];
  return Object.entries(obj).map(([key, value]) => ({
    [idKey]: key,
    ...value,
  }));
};

export const keyToValue = (key, prefix = "t", suffix = "name") => {
  return DATA?.[`${prefix}_${key.replace("^", "")}_${suffix}`] ?? key;
};

export const formatNumber = (num) => {
  if (typeof num !== "number" && isNaN(num)) return num;
  const mod100 = num % 100;

  if (mod100 >= 11 && mod100 <= 13) {
    return num + "th";
  }

  switch (num % 10) {
    case 1:
      return num + "st";
    case 2:
      return num + "nd";
    case 3:
      return num + "rd";
    default:
      return num + "th";
  }
};

export const getMatchFormat = (format) => {
  switch (format) {
    case "0":
      return "Test";
    case "1":
      return "ODI";
    case "2":
      return "T20";
    default:
      return "Unknown Format";
  }
};

export const getScoreString = (score) => {
  if (!score) return "";
  let scoreStr = String(score);

  if (score.includes("/10")) scoreStr = scoreStr.replace("/10", "");
  scoreStr = scoreStr.replace("(", " (");
  scoreStr = scoreStr + ")";
  if (score.includes("!")) scoreStr = scoreStr + " (d)";
  if (score.includes("!")) scoreStr = scoreStr.replace("!", "");
  return scoreStr;
};

export function getMatchState(d, n) {
  const nNum = typeof n === "string" ? parseInt(n, 10) : n;
  if (nNum === 8) return "completed";
  if (nNum === 9) return "abandoned";
  if (nNum === 30) return "stumps";
  if (nNum === 4 || nNum === 18) return "live";
  if (nNum === 4) return "live";
  // d=1 with n=0 → upcoming; d=2 with n=0 means unusual (treat as completed)
  if (d === 2) return "completed";
  return "upcoming";
}
