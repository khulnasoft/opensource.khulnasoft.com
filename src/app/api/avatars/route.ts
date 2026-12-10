//
// Copyright (c) KhulnaSoft.
// Licensed under the MIT license. See LICENSE file in the project root for full license information.
//

import { NextResponse } from "next/server";
import { githubFetch, GITHUB_ORG, GitHubEvent } from "@/lib/github";

export async function GET() {
  try {
    const events = await githubFetch<GitHubEvent[]>(
      `/orgs/${GITHUB_ORG}/events?per_page=60`,
    );

    const seen = new Set<string>();
    const avatars: string[] = [];
    for (const event of events) {
      const avatar = event.actor?.avatar_url;
      if (avatar && !seen.has(avatar)) {
        seen.add(avatar);
        avatars.push(avatar);
        if (avatars.length >= 24) break;
      }
    }

    return NextResponse.json({ avatars });
  } catch (error) {
    console.error("Failed to fetch avatars:", error);
    return NextResponse.json({ avatars: [] }, { status: 500 });
  }
}
