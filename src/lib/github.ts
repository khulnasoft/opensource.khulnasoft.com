//
// Copyright (c) KhulnaSoft.
// Licensed under the MIT license. See LICENSE file in the project root for full license information.
//

export const GITHUB_ORG = "khulnasoft";

const GITHUB_API = "https://api.github.com";

export async function githubFetch<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "opensource.khulnasoft.com",
    ...(init?.headers as Record<string, string> | undefined),
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${GITHUB_API}${path}`, {
    ...init,
    headers,
    next: { revalidate: 300 },
  });
  if (!res.ok) {
    throw new Error(
      `GitHub API ${path} failed: ${res.status} ${res.statusText}`,
    );
  }
  return res.json() as Promise<T>;
}

export type GitHubEvent = {
  id: string;
  type: string;
  actor: { login: string; avatar_url: string };
  repo: { name: string; url: string };
  payload: {
    action?: string;
    ref_type?: string;
    ref?: string;
    head?: string;
    number?: number;
    pull_request?: {
      html_url?: string;
      title?: string | null;
      number?: number;
      state?: string;
      merged?: boolean;
      merged_at?: string | null;
    };
    issue?: { html_url?: string; title?: string | null; number?: number };
    comment?: { html_url?: string };
    release?: { html_url?: string; name?: string | null };
    pages?: { html_url?: string }[];
    [key: string]: unknown;
  };
  created_at: string;
  public?: boolean;
};

export function orgRepoParts(repoName: string) {
  const [orgName, name] = repoName.split("/");
  return { orgName, repoName: name };
}

export function eventActivityUrl(event: GitHubEvent): string {
  const p = event.payload || {};
  return (
    p.pull_request?.html_url ||
    p.issue?.html_url ||
    p.comment?.html_url ||
    p.release?.html_url ||
    p.pages?.[0]?.html_url ||
    `https://github.com/${event.repo.name}`
  );
}

export function eventTitle(event: GitHubEvent): string {
  const p = event.payload || {};
  const { repoName } = orgRepoParts(event.repo.name);
  switch (event.type) {
    case "PullRequestEvent":
      return p.pull_request?.title || `Pull request in ${repoName}`;
    case "IssuesEvent":
      return p.issue?.title || `Issue in ${repoName}`;
    case "IssueCommentEvent":
      return p.issue?.title || `Issue comment in ${repoName}`;
    case "PullRequestReviewEvent":
      return p.pull_request?.title || `Pull request review in ${repoName}`;
    case "PullRequestReviewCommentEvent":
      return (
        p.pull_request?.title || `Pull request review comment in ${repoName}`
      );
    case "PushEvent": {
      const head = p.head;
      return head?.split("/").pop() || `Push to ${repoName}`;
    }
    case "CreateEvent":
      return `${p.ref_type || "ref"} ${p.ref || ""} in ${repoName}`.trim();
    case "ReleaseEvent":
      return p.release?.name || `Release in ${repoName}`;
    case "WatchEvent":
      return `Starred ${repoName}`;
    default:
      return `${event.type.replace("Event", "")} in ${repoName}`;
  }
}

// Maps GitHub Events API types/actions to webhook-style event names
// understood by the UI widgets (e.g. "pull_request.opened").
export function webhookEventType(event: GitHubEvent): string {
  const action = event.payload?.action;
  switch (event.type) {
    case "PullRequestEvent":
      return `pull_request.${action || "opened"}`;
    case "IssuesEvent":
      return action === "labeled"
        ? "issues.labeled"
        : `issues.${action || "opened"}`;
    case "IssueCommentEvent":
      return "issue_comment.created";
    case "PullRequestReviewEvent":
      return "pull_request_review.submitted";
    case "PullRequestReviewCommentEvent":
      return "pull_request_review_comment.created";
    default:
      return event.type.replace(/Event$/, "").toLowerCase();
  }
}

export function labelForegroundColor(hexColor: string): string {
  const hex = hexColor.replace("#", "");
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  // Relative luminance approximation
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.6 ? "#000000" : "#ffffff";
}
