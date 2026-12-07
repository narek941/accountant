import React from 'react';
import Document, { Head, Html, Main, NextScript } from 'next/document';

const HTML_LANG = { am: 'hy', ru: 'ru', en: 'en' };

export default class extends Document {
  static async getInitialProps(ctx) {
    const initialProps = await Document.getInitialProps(ctx);
    const lng = ctx.req && (ctx.req.lng || ctx.req.language);
    return { ...initialProps, htmlLang: HTML_LANG[lng] || 'hy' };
  }

  render() {
    const { htmlLang } = this.props;
    return (
      <Html lang={htmlLang}>
        <Head>
          <link rel="manifest" href="/manifest.json" />
          <meta
            name="apple-mobile-web-app-status-bar-style"
            content="default"
          />
          <meta name="format-detection" content="telephone=no" />
          <link rel="shortcut icon" href="/favicon.ico" />
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link
            rel="preconnect"
            href="https://fonts.gstatic.com"
            crossOrigin="anonymous"
          />
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600&family=Manrope:wght@300;400;500;600&family=Noto+Sans+Armenian:wght@300;400;500;600&family=Noto+Serif+Armenian:wght@400&family=Playfair+Display:ital,wght@1,400;1,500&display=swap"
          />
          <link
            rel="stylesheet"
            type="text/css"
            href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick.min.css"
          />
          <meta
            name="google-site-verification"
            content="wBhc0DPwuglJI3u6Atuczxwwc4sRaao-9F8cTVeoUtM"
          />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
