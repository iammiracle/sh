import Document, { Head, Html, Main, NextScript } from "next/document";
import React from "react";

export default class MyDocument extends Document {
  // eslint-disable-next-line class-methods-use-this
  render() {
    const siteUrl =
      process.env.NEXT_PUBLIC_MARKETING_URL || "https://sellhustle.com";

    return (
      <Html lang="en">
        <Head>
          <link
            rel="preconnect"
            href="https://fonts.googleapis.com"
            crossOrigin="anonymous"
          />
          <link
            rel="preconnect"
            href="https://fonts.gstatic.com"
            crossOrigin="anonymous"
          />
          <meta charSet="utf-8" />
          <meta name="theme-color" content="#ffffff" />
          <link
            href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,200;0,300;0,400;0,500;0,600;0,700;1,200;1,300;1,400;1,500;1,600;1,700&display=swap"
            rel="stylesheet"
          />
          {/* preload images start */}
          <link
            rel="preload"
            href={`${process.env.NEXT_PUBLIC_ASSETS_URL}/shopping-online_8ej_OI22c_.jpg`}
            as="image"
          />
          <link
            rel="preload"
            href={`${process.env.NEXT_PUBLIC_ASSETS_URL}/selling-in-store_1FDKlwLNY.jpg`}
            as="image"
          />
          <link
            rel="preload"
            href={`${process.env.NEXT_PUBLIC_ASSETS_URL}/live-commerce_vtdb6ivjX.jpg`}
            as="image"
          />
          <link
            rel="preload"
            href={`${process.env.NEXT_PUBLIC_ASSETS_URL}/delivery_9toa9psYh.jpg`}
            as="image"
          />
          {/* preload images end */}
          {/* og meta */}
          <meta property="og:url" content={siteUrl} />
          <link rel="canonical" href={siteUrl} />
          <meta property="og:type" content="website" />
          <meta name="twitter:card" content="summary" />
          <meta property="twitter:domain" content={siteUrl} />
          <meta property="twitter:url" content={siteUrl} />
          <meta name="twitter:creator" content="@sellhustle" />
          {/* pwa tags */}
          <meta name="apple-mobile-web-app-capable" content="yes" />
          <meta
            name="apple-mobile-web-app-status-bar-style"
            content="default"
          />
          <meta name="apple-mobile-web-app-title" content="SellHustle" />

          <meta name="mobile-web-app-capable" content="yes" />
          <meta name="application-name" content="SellHustle" />
          <meta name="format-detection" content="telephone=no" />
          <meta name="msapplication-TileColor" content="#ffffff" />
          <meta name="msapplication-tap-highlight" content="no" />
          <link rel="apple-touch-icon" href="/favicon.ico" />
          <link rel="icon" href="/favicon.ico" />
          <link rel="shortcut icon" href="/favicon.ico" type="image/x-icon" />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
