//
// Copyright (c) KhulnaSoft, Ltd.
// Licensed under the MIT license. See LICENSE file in the project root for full license information.
//

import Link from "next/link";
import React from "react";

export default function Why() {
  return (
    <div className="split-content text-white">
      <div
        className="split-content__content split-content__content--left"
        style={{
          backgroundColor: "#0070f2", // overriding color for more contrast
        }}
      >
        <div data-animate-in="fade" data-animate-in-delay="200">
          <h2 className="mb-4">
            <span className="h5">KhulnaSoft&apos;s communities</span>
            <span className="h2">Get involved</span>
          </h2>
          <p className="p-lg font-weight-400">
            {`
                We are building value together and welcome everyone to
                participate. Together, in the open, it's an exciting
                time to use technology to build hacks, apps, and services.
                `}
          </p>
          <div className="mt-6">
            <Link className="link-arrow" href="/collaborate#get-involved">
              Happening now
            </Link>
            <br />
            <Link className="link-arrow" href="/collaborate#get-started">
              Find a &quot;good first issue&quot;
            </Link>
            <br />
            <Link className="link-arrow" href="/projects">
              Featured projects
            </Link>
          </div>
        </div>

        <img src="/images/direction/stripes-corner.svg" alt="" />
      </div>

      <div className="split-content__content split-content__content--right">
        <div data-animate-in="fade" data-animate-in-delay="200">
          <h2 className="mb-4">
            <span className="h5">Built in the open</span>
            <span className="h2">Our projects</span>
          </h2>
          <p className="p-lg font-weight-400">
            {`
            KhulnaSoft develops and maintains a growing collection of open source
            projects, from security tooling and cloud infrastructure to AI and
            developer experience.
            `}
          </p>
          <p className="p-lg font-weight-400">
            Everything is developed publicly on GitHub and welcomes community
            contributions.
          </p>

          <div className="mt-6">
            <Link className="link-arrow" href="/projects">
              Featured projects
            </Link>
            <br />
            <Link className="link-arrow" href="/projects/explore">
              Explore all projects
            </Link>
            <br />
            <Link
              className="link-arrow"
              href="https://github.com/khulnasoft"
              target="_blank"
              rel="noopener"
            >
              KhulnaSoft on GitHub
            </Link>
          </div>
        </div>
        <img src="/images/direction/dots-corner.svg" alt="" />
      </div>
    </div>
  );
}
