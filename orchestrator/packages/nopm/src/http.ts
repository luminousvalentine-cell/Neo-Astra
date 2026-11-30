import { NopmError } from "./index.js";

export const USER_AGENT = "neo-astra-nopm/0.1.0";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function fetchJsonObject(
  fetchImpl: typeof fetch,
  url: string,
  action: string,
): Promise<Record<string, unknown>> {
  let response: Response;
  try {
    response = await fetchImpl(url, {
      headers: { "User-Agent": USER_AGENT, Accept: "application/json" },
    });
  } catch (error) {
    throw new NopmError(
      "NP0011",
      `Unable to ${action}: ${error instanceof Error ? error.message : String(error)}`,
      url,
      { cause: error },
    );
  }
  if (!response.ok) {
    throw new NopmError("NP0011", `Unable to ${action}: HTTP ${response.status}.`, url);
  }
  let value: unknown;
  try {
    value = await response.json();
  } catch (error) {
    throw new NopmError("NP0011", `Unable to parse JSON while trying to ${action}.`, url, {
      cause: error,
    });
  }
  if (!isRecord(value)) {
    throw new NopmError("NP0011", `Unexpected JSON while trying to ${action}.`, url);
  }
  return value;
}
