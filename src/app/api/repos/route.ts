//
// Copyright (c) KhulnaSoft.
// Licensed under the MIT license. See LICENSE file in the project root for full license information.
//

import { NextRequest, NextResponse } from "next/server";
import { githubFetch, GITHUB_ORG } from "@/lib/github";

type GitHubRepo = {
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  forks_count: number;
  stargazers_count: number;
  open_issues_count: number;
  language: string | null;
};

type GitHubSearchResponse = {
  total_count: number;
  items: GitHubRepo[];
};

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") || "";
  const languages = (searchParams.get("languages") || "")
    .split(",")
    .map((l) => l.trim())
    .filter(Boolean);

  const qualifiers = [`org:${GITHUB_ORG}`];
  for (const lang of languages) {
    qualifiers.push(`language:${lang}`);
  }
  if (q) {
    qualifiers.push(q);
  }

  try {
    const data = await githubFetch<GitHubSearchResponse>(
      `/search/repositories?q=${encodeURIComponent(qualifiers.join(" "))}&sort=stars&order=desc&per_page=30`,
    );

    const repos = data.items.map((repo) => ({
      name: repo.name,
      description: repo.description || "",
      html_url: repo.html_url,
      homepage: repo.homepage || "",
      forks_count: repo.forks_count,
      stargazers_count: repo.stargazers_count,
      open_issues_count: repo.open_issues_count,
      language: repo.language || "",
    }));

    return NextResponse.json({
      page: 1,
      totalPages: Math.ceil(data.total_count / 30),
      repos,
    });
  } catch (error) {
    console.error("Failed to fetch repositories:", error);
    return NextResponse.json(
      { page: 1, totalPages: 0, repos: [] },
      { status: 500 },
    );
  }
}
