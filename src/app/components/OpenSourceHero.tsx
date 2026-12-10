//
// Copyright (c) KhulnaSoft, Ltd.
// Licensed under the MIT license. See LICENSE file in the project root for full license information.
//

import React from "react";
import Link from "next/link";

import OpenSourceAvatars from "./OpenSourceAvatars";

export default function OpenSourceHero() {
  return (
    <div className="wrapper-full bg-dark">
      <div className="wrapper py-6 my-6">
        <div className="d-md-flex flex-justify-between">
          <div className="col-12 col-md-7 col-lg-7 mb-6 mb-md-0">
            <h1
              className="h1-xl mb-6"
              x-data-animate-in="fade"
              x-data-animate-in-delay="100"
            >
              Open.
              <br />
              Secure.
              <br />
              Together.
            </h1>
            <p
              className="p-lg text-white col-md-11 col-lg-9"
              x-data-animate-in="fade"
              x-data-animate-in-delay="220"
            >
              {`
              KhulnaSoft builds security tooling, cloud infrastructure, and AI
              projects in the open — and invites the community to build with us.
              `}
            </p>
            <div data-animate-in="fade" data-animate-in-delay="240">
              <Link className="link-arrow text-white mt-4" href="/collaborate">
                Get involved
              </Link>
              <br />
              <Link className="link-arrow text-white mt-4" href="/projects">
                Explore projects
              </Link>
            </div>
          </div>
          <OpenSourceAvatars />
        </div>
      </div>
    </div>
  );
}
