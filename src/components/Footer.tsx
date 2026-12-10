//
// Copyright (c) KhulnaSoft.
// Licensed under the MIT license. See LICENSE file in the project root for full license information.
//

"use client";

import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <>
      <div className="wrapper-full bg-dark">
        <div className="py-6 my-6">
          <div className="wrapper ">
            <div className="d-md-flex flex-justify-between">
              <div className="col-12 col-md-7 col-lg-7 mb-6 mb-md-0">
                <div className="text-white" data-animate-in="fade">
                  <ul className="list-style-none">
                    <li>
                      <a
                        className="mt-4 link-arrow-external"
                        href="https://github.com/khulnasoft"
                        target="_blank"
                        rel="noopener"
                      >
                        <img
                          className="mr-2"
                          src="/images/github.svg"
                          alt="GitHub icon"
                          title="GitHub icon"
                        />
                        khulnasoft on GitHub
                      </a>
                    </li>
                    <li>
                      <a
                        className="mt-4 link-arrow-external"
                        href="https://khulnasoft.com"
                        target="_blank"
                        rel="noopener"
                      >
                        <img
                          className="mr-2"
                          src="/images/github.svg"
                          alt="KhulnaSoft icon"
                          title="KhulnaSoft icon"
                        />
                        khulnasoft.com
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-12 col-md-5 col-lg-4 pl-md-4 pl-lg-2">
                <figure className="intro-svg">
                  <img
                    src="/images/open-source-footer.svg"
                    alt="Circles, dots, and other shapes representing components, building blocks, things that work together."
                  />
                </figure>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="site-footer" role="contentinfo">
        <div className="wrapper d-xl-flex flex-justify-between flex-items-center flex-column">
          <div className="site-footer__brand flex-column">
            <p className="mb-4">
              Built by the{" "}
              <Link className="link-decorated" href="/thanks">
                open source
              </Link>{" "}
              community
            </p>
          </div>

          <ul>
            <li>
              <a
                href="https://github.com/khulnasoft"
                target="_blank"
                rel="noopener"
              >
                GitHub
              </a>
            </li>
            <li>
              <a href="/codeofconduct">Code of Conduct</a>
            </li>
            <li>
              <a href="https://khulnasoft.com" target="_blank" rel="noopener">
                KhulnaSoft
              </a>
            </li>
            <li>
              <p>
                © <span id="year">{year}</span> KhulnaSoft
              </p>
            </li>
          </ul>
        </div>
      </footer>
    </>
  );
}
