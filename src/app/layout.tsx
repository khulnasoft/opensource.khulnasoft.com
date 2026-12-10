//
// Copyright (c) KhulnaSoft.
// Licensed under the MIT license. See LICENSE file in the project root for full license information.
//

import fs from "fs";

import "./globals.css";
import "./styles/main.scss";

// import type { Metadata } from 'next';
// import Head from 'next/head';
// import Script from 'next/script';

import Footer from "../components/Footer";
import TelemetryHead from "../components/TelemetryHead";
import TelemetryBody from "../components/TelemetryBody";
import TelemetryScript from "../components/TelemetryScript";
import KhulnaSoftOpenSourceHeader from "@/components/OpenSourceHeader";
import { isTelemetryEnabled } from "./telemetry";

// export const metadata: Metadata = {
//   title: 'KhulnaSoft Open Source',
//   description: 'KhulnaSoft Open Source',
// };

// CONSIDER: if actually opensource.khulnasoft.com prod build, only then add telemetry
// (right now any Next.js prod build will add telemetry)

const startupJavaScript = fs.readFileSync("./src/app/startup.js", "utf8");

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const shouldRenderTelemetry = isTelemetryEnabled();

  // for simplicity, in the port away from Jekyll, we didn't move
  //
  // everything... including these attributes:
  // - canonical: <link rel="canonical" href="{{ page.url | replace:'index.html','' | absolute_url }}">
  //
  // older tags around how the old site was built:
  // - stylesheet: <link rel="stylesheet" media="screen" href="{{ '/assets/css/index.css' | relative_url }}?v=1d" />
  // - handlebars
  // - jQuery
  // - jQuery timeago
  // - the <body /> ID used to have the page.id from Jekyll
  //
  // older stuff just cutting for now:
  // - site.webmanifest: <link rel="manifest" href="{{ '/assets/images/favicons/site.webmanifest' | relative_url }}">
  // - {% seo %}
  //
  // other JavaScript dependencies:
  // - gsap.min.js
  // - DrawSVGPlugin.min.js

  // legacy code: after the page loads, add the "page-ready" class to the body classlist
  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: startupJavaScript,
          }}
        />
        <meta name="theme-color" content="#258ede" />
        <link rel="manifest" href="/images/favicons/site.webmanifest" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/images/favicons/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/images/favicons/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/images/favicons/favicon-16x16.png"
        />
        <meta
          name="msapplication-config"
          content="/images/favicons/browserconfig.xml"
        />
        <meta name="msapplication-TileColor" content="#258ede" />
        <link
          rel="shortcut icon"
          type="image/x-icon"
          href="/images/favicons/favicon.ico"
        />
        <link
          rel="mask-icon"
          href="/images/favicons/safari-pinned-tab.svg"
          color="#258ede"
        />
        <meta httpEquiv="cleartype" content="off" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="KhulnaSoft Open Source" />
        <meta
          property="og:title"
          content="Open source projects and samples from KhulnaSoft"
        />
        <meta
          property="og:description"
          content="KhulnaSoft builds security tooling, cloud infrastructure, and AI projects in the open — and invites the community to build with us."
        />
        <meta
          property="og:image"
          content="https://opensource.khulnasoft.com/images/social/og-image.png"
        />
        <meta name="twitter:card" content="summary_large_image" />
        {shouldRenderTelemetry && <TelemetryHead />}
      </head>
      <body className="page-loading no-js">
        {shouldRenderTelemetry && <TelemetryBody />}

        <a className="skip-to-content" href="#content" tabIndex={1}>
          skip to content
        </a>

        <KhulnaSoftOpenSourceHeader site="opensource.khulnasoft.com" />

        <main id="content" className="main page-content" aria-label="Content">
          {children}
        </main>

        <Footer />

        {/* Scripts */}
        {/*
        <script src="/js/gsap.min.js"></script>
        <script src="/js/DrawSVGPlugin.min.js"></script>
        */}

        {/* Production telemetry script */}
        {shouldRenderTelemetry && <TelemetryScript />}
      </body>
    </html>
  );
}
