//
// Copyright (c) KhulnaSoft.
// Licensed under the MIT license. See LICENSE file in the project root for full license information.
//

import { NextResponse } from "next/server";
import {
  githubFetch,
  GITHUB_ORG,
  GitHubEvent,
  orgRepoParts,
  eventActivityUrl,
  eventTitle,
  webhookEventType,
} from "@/lib/github";

type Event = {
  id: string;
  repoName: string;
  orgName: string;
  created: string;
  actorLogin: string;
  actorAvatar: string;
  type: string;
  activityUrl: string;
  repoUrl: string;
  title: string;
};

const STREAM_EVENT_TYPES = new Set([
  "PushEvent",
  "PullRequestEvent",
  "IssuesEvent",
  "IssueCommentEvent",
  "PullRequestReviewEvent",
  "PullRequestReviewCommentEvent",
  "CreateEvent",
  "ReleaseEvent",
  "WatchEvent",
  "ForkEvent",
]);

export async function GET() {
  try {
    const events = await githubFetch<GitHubEvent[]>(
      `/orgs/${GITHUB_ORG}/events?per_page=60`,
    );

    const activities: Event[] = events
      .filter(
        (event) => event.public !== false && STREAM_EVENT_TYPES.has(event.type),
      )
      .slice(0, 30)
      .map((event) => {
        const { orgName, repoName } = orgRepoParts(event.repo.name);
        return {
          id: event.id,
          repoName,
          orgName,
          created: event.created_at,
          actorLogin: event.actor.login,
          actorAvatar: event.actor.avatar_url,
          type: webhookEventType(event),
          activityUrl: eventActivityUrl(event),
          repoUrl: `https://github.com/${event.repo.name}`,
          title: eventTitle(event),
        };
      });

    const dates = activities.map((a) => a.created).sort();
    return NextResponse.json({
      future: dates[dates.length - 1] || new Date().toISOString(),
      past: dates[0] || new Date().toISOString(),
      activities,
    });
  } catch (error) {
    console.error("Failed to fetch activity stream:", error);
    return NextResponse.json(
      { future: "", past: "", activities: [] },
      { status: 500 },
    );
  }
}
