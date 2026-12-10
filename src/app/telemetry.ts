//
// Copyright (c) KhulnaSoft, Ltd..
// Licensed under the MIT license. See LICENSE file in the project root for full license information.
//

export function isTelemetryEnabled() {
  return process.env.NEXT_ENABLE_TELEMETRY === "1";
}
