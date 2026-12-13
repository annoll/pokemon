import { TOTAL_POKEMON } from "../data/generations";

const MAX_TEAM = 6;
const MAX_NAME = 24;
const BASE64URL = /^[A-Za-z0-9_-]*$/;

// Caught ids become a bitset (bit n-1 = id n), trimmed and base64url encoded.
export const encodeCaught = (ids) => {
  const bytes = new Uint8Array(Math.ceil(TOTAL_POKEMON / 8));
  ids.forEach((id) => {
    if (id >= 1 && id <= TOTAL_POKEMON) {
      bytes[(id - 1) >> 3] |= 1 << ((id - 1) & 7);
    }
  });
  let end = bytes.length;
  while (end > 0 && bytes[end - 1] === 0) end -= 1;
  let binary = "";
  for (let i = 0; i < end; i += 1) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};

// Returns an array of ids, or null when the text is not a valid card.
export const decodeCaught = (text) => {
  if (!BASE64URL.test(text) || text.length > 400) return null;
  try {
    const padded = text.replace(/-/g, "+").replace(/_/g, "/");
    const binary = atob(padded + "=".repeat((4 - (padded.length % 4)) % 4));
    if (binary.length > Math.ceil(TOTAL_POKEMON / 8)) return null;
    const ids = [];
    for (let i = 0; i < binary.length; i += 1) {
      const byte = binary.charCodeAt(i);
      for (let bit = 0; bit < 8; bit += 1) {
        const id = i * 8 + bit + 1;
        if (byte & (1 << bit) && id <= TOTAL_POKEMON) ids.push(id);
      }
    }
    return ids;
  } catch {
    return null;
  }
};

export const cleanName = (name) => (name ?? "").trim().slice(0, MAX_NAME);

export const buildShareQuery = ({ name, caughtIds, teamIds }) => {
  const params = new URLSearchParams();
  params.set("d", encodeCaught(caughtIds));
  if (teamIds.length > 0) params.set("t", teamIds.join(","));
  if (cleanName(name)) params.set("n", cleanName(name));
  return params.toString();
};

// Reads a shared card from URL params; null when "d" is missing or invalid.
export const parseShareParams = (params) => {
  if (!params.has("d")) return null;
  const caughtIds = decodeCaught(params.get("d"));
  if (!caughtIds) return null;
  const teamIds = (params.get("t") ?? "")
    .split(",")
    .map(Number)
    .filter((id, i, all) =>
      Number.isInteger(id) && id >= 1 && id <= TOTAL_POKEMON && all.indexOf(id) === i
    )
    .slice(0, MAX_TEAM);
  return { name: cleanName(params.get("n")), caughtIds, teamIds };
};
