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

type Contribution = {
  repoName: string;
  orgName: string;
  title?: string | null;
  id: string;
  context?: string;
  payload: {
    number?: number;
    pull_request?: {
      state: string;
      merged: boolean;
      title?: string | null;
      number: number;
    };
  };
  action: string;
  created: string;
  actorLogin: string;
  actorAvatar: string;
  type: string;
  repoUrl: string;
  activityUrl: string;
};

const CONTRIBUTION_EVENT_TYPES = new Set([
  "PullRequestEvent",
  "IssuesEvent",
  "IssueCommentEvent",
  "PullRequestReviewEvent",
  "PullRequestReviewCommentEvent",
]);

export async function GET() {
  const past = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();

  try {
    const events = await githubFetch<GitHubEvent[]>(
      `/orgs/${GITHUB_ORG}/events?per_page=60`,
    );

    const contributions: Contribution[] = events
      .filter((event) => CONTRIBUTION_EVENT_TYPES.has(event.type))
      .slice(0, 30)
      .map((event) => {
        const { orgName, repoName } = orgRepoParts(event.repo.name);
        const p = event.payload || {};
        const pr = p.pull_request;
        const merged = Boolean(pr?.merged || pr?.merged_at);
        const type = webhookEventType(event);

        return {
          repoName,
          orgName,
          title: eventTitle(event),
          id: event.id,
          context: merged ? "merged" : undefined,
          payload: {
            number: pr?.number ?? p.issue?.number,
            pull_request:
              pr?.number != null
                ? {
                    state: pr.state || "open",
                    merged,
                    title: pr.title || null,
                    number: pr.number,
                  }
                : undefined,
          },
          action: p.action || "",
          created: event.created_at,
          actorLogin: event.actor.login,
          actorAvatar: event.actor.avatar_url,
          type,
          repoUrl: `https://github.com/${event.repo.name}`,
          activityUrl: eventActivityUrl(event),
        };
      });

    return NextResponse.json({
      future: new Date().toISOString(),
      past,
      contributions,
    });
  } catch (error) {
    console.error("Failed to fetch contributions:", error);
    return NextResponse.json(
      { future: "", past, contributions: [] },
      { status: 500 },
    );
  }
}
