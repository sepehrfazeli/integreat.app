import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link href="https://fonts.googleapis.com/css2?family=Saira:wght@400;700&display=swap" rel="stylesheet" />
        {/* Orator_Std_Medium font was not free :( */}
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
