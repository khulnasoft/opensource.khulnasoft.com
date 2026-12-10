//
// Copyright (c) KhulnaSoft.
// Licensed under the MIT license. See LICENSE file in the project root for full license information.
//

import { NextResponse } from "next/server";
import { githubFetch, GITHUB_ORG, labelForegroundColor } from "@/lib/github";

type Issue = {
  id: string;
  issueNumber: number;
  repoName: string;
  orgName: string;
  created: string;
  type: string;
  activityUrl: string;
  repoUrl: string;
  title: string;
  labels?: {
    name: string;
    color: string;
    foreground: string;
  }[];
};

type GitHubIssue = {
  id: number;
  number: number;
  title: string;
  html_url: string;
  created_at: string;
  repository_url: string;
  labels: { name: string; color: string }[];
};

type GitHubSearchResponse = {
  items: GitHubIssue[];
};

async function searchIssues(label: string): Promise<Issue[]> {
  const query = `org:${GITHUB_ORG} is:issue is:open label:"${label}"`;
  const data = await githubFetch<GitHubSearchResponse>(
    `/search/issues?q=${encodeURIComponent(query)}&sort=created&order=desc&per_page=10`,
  );

  return data.items.map((issue) => {
    const repoFullName = issue.repository_url.split("/repos/")[1] || "";
    const [orgName, repoName] = repoFullName.split("/");
    return {
      id: String(issue.id),
      issueNumber: issue.number,
      repoName,
      orgName,
      created: issue.created_at,
      type: "issues.opened",
      activityUrl: issue.html_url,
      repoUrl: `https://github.com/${repoFullName}`,
      title: issue.title,
      labels: issue.labels.map((label) => ({
        name: label.name,
        color: label.color,
        foreground: labelForegroundColor(label.color),
      })),
    };
  });
}

export async function GET() {
  const past = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();

  try {
    const [goodFirst, helpWanted] = await Promise.all([
      searchIssues("good first issue").catch(() => [] as Issue[]),
      searchIssues("help wanted").catch(() => [] as Issue[]),
    ]);

    const issues = goodFirst.slice(0, 10);
    const helpWantedIssues = helpWanted
      .filter((issue) => !issues.some((i) => i.id === issue.id))
      .slice(0, 10);

    return NextResponse.json({
      future: new Date().toISOString(),
      past,
      issues,
      helpWanted: helpWantedIssues,
    });
  } catch (error) {
    console.error("Failed to fetch issues:", error);
    return NextResponse.json(
      { future: "", past, issues: [], helpWanted: [] },
      { status: 500 },
    );
  }
}
