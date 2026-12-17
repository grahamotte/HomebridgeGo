export const PLATFORM_NAME = "GoWacFans";
export const PLUGIN_NAME = "homebridge-go-wac-fans";

export const BONJOUR_TYPE = "easylink";

// Fans can take several seconds to wake their Wi-Fi after idling, so timeouts are generous.
// A fan's Wi-Fi can also drop out for a few seconds at a time, so a fan counts as unreachable
// only once its polls have kept failing for `unreachableAfterMs`.
export interface Timing {
  readonly discoveryIntervalMs: number;
  readonly discoveryTimeoutMs: number;
  readonly sweepIntervalMs: number;
  readonly requestTimeoutMs: number;
  readonly pollIntervalMs: number;
  readonly cacheTtlMs: number;
  readonly unreachableAfterMs: number;
}

export const DEFAULT_TIMING: Timing = {
  discoveryIntervalMs: 300000,
  discoveryTimeoutMs: 8000,
  sweepIntervalMs: 1800000,
  requestTimeoutMs: 15000,
  pollIntervalMs: 30000,
  cacheTtlMs: 5000,
  unreachableAfterMs: 45000
};
