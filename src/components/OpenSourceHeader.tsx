//
// Copyright (c) KhulnaSoft, Ltd.
// Licensed under the MIT license. See LICENSE file in the project root for full license information.
//

"use client";

import { FunctionComponent, useCallback, useState } from "react";

// React
// import { useNavigate } from 'react-router-dom';
// import { Link } from '@primer/react';

// Next
import Link from "next/link";
import Image from "next/image";

import "./OpenSourceHeader.scss";
import "@primer/css/layout/index.scss"; // with { "with": "sass:map" };
import "@primer/css/buttons/index.scss"; // with { "with": "sass:map" };

//import '../../components/layout/Layout.scss';

import { useGlobalScroll } from "../hooks/useGlobalEvent";

import KhulnaSoftOpenSourceLogo from "./KhulnaSoftOpenSourceLogo.svg";
// import UserSystemButton from '../../components/layout/UserSystemButton';

type Props = {
  siteSection?: string;
  showDevelopmentHeader?: boolean;
  site: "opensource.khulnasoft.com";
};

type LinkProps = {
  href: string;
  title: string;
};

const OPENSOURCE_SITE_LINKS: LinkProps[] = [
  { href: "/collaborate", title: "Get involved" },
  { href: "/projects", title: "Projects" },
  { href: "/contributions", title: "Contributions" },
  { href: "/codeofconduct", title: "Code of Conduct" },
];

const KhulnaSoftOpenSourceHeader: FunctionComponent<Props> = ({
  site,
  siteSection,
  showDevelopmentHeader,
}) => {
  const selected = siteSection || "github";
  const selectedClassName = "is-active";

  // const navigate = useNavigate();
  const [lastScrollTop, setLastScrollTop] = useState(0);

  const callback = useCallback(() => {
    // Adapted for React from the JavaScript + jQuery implementation we launched
    // in the public site here: https://github.com/khulnasoft/opensource.khulnasoft.coma0a8eed46c35ff85e88053172cb1e3d6e112d31f/_dev/js/main.js
    const header = document.getElementById(
      showDevelopmentHeader ? "site-header-dev" : "site-header",
    );
    if (window.pageYOffset >= 120) {
      header?.classList.add("is-sticky");
    } else {
      header?.classList.remove("is-sticky");
    }
    let currentScrollTop =
      window.pageYOffset || document.documentElement.scrollTop;
    if (currentScrollTop <= 0) {
      currentScrollTop = 0;
    }
    if (currentScrollTop > lastScrollTop) {
      if (header?.classList.contains("scrolling-up")) {
        header?.classList.remove("scrolling-up");
      }
    } else {
      if (!header?.classList.contains("scrolling-up")) {
        header?.classList.add("scrolling-up");
      }
    }
    if (lastScrollTop !== currentScrollTop) {
      setLastScrollTop(currentScrollTop);
    }
  }, [lastScrollTop, showDevelopmentHeader]);

  useGlobalScroll(callback);

  return (
    <>
      <header
        id={showDevelopmentHeader ? "site-header-dev" : "site-header"}
        role="banner"
      >
        <div
          className={`site-header${showDevelopmentHeader ? "-dev" : ""}__inner`}
        >
          <div className="site-logo">
            <Link href="/">
              <Image
                src={KhulnaSoftOpenSourceLogo}
                alt="KhulnaSoft | Open Source logo"
              />
              <span className="sr-only">Return to homepage</span>
            </Link>
          </div>
          <ul className="site-header__nav list-style-none">
            {site === "opensource.khulnasoft.com" && (
              <>
                {OPENSOURCE_SITE_LINKS.map((link) => (
                  <li
                    key={link.href}
                    className={
                      selected === link.href ? selectedClassName : undefined
                    }
                  >
                    <Link href={link.href}>{link.title}</Link>
                  </li>
                ))}
                <li>
                  <a
                    className="external"
                    href="https://github.com/khulnasoft"
                    target="_blank"
                  >
                    GitHub
                  </a>
                </li>
              </>
            )}
          </ul>
          <div className="site-header__utilities">
            <>
              {/*
              <UserSystemButton />
            */}
            </>
          </div>
        </div>
      </header>
      {/*
      <nav id="navigation">
        <div className="site-navigation">
          <div>
            <ul className="main-nav">
              <li>
                <form className="search-form" role="search" action="/projects/explore" method="GET">
                  <label>
                    <span className="sr-only">Search projects</span>
                  </label>
                  <input id="mobile-search" type="text" name="q" placeholder="Search" />
                </form>
              </li>
              <li>
                <a className="is-active" href="/">Home</a>
              </li>
              <li>
                <a className="is-active" href="/">Other</a>
              </li>
            </ul>
          </div>
        </div>
        <span className="navigation-screen js-menu-trigger"></span>
      </nav>
      */}
      {/*
      <div className="search-form-mobile">
        <form className="search-form" role="search" action="/projects/explore" method="GET">
          <label>
            <span className="sr-only">Search projects</span>
          </label>
          <input id="mobile-search" type="text" name="q" placeholder="Search" />
        </form>
      </div>*/}
    </>
  );
};

export default KhulnaSoftOpenSourceHeader;
