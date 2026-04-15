import Head from 'next/head';
import styles from '../styles/Home.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Pretty in Pink</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        <span className={styles.kicker}>Simple Next.js Server</span>
        <h1 className={styles.title}>
          Pretty in <span className={styles.accent}>pink</span>.
        </h1>

        <p className={styles.description}>
          A softer, brighter starter page with a candy-toned palette, playful
          cards, and just enough shine to feel finished.
        </p>

        <div className={styles.codePill}>
          <span>Now styling</span>
          <code>pages/index.js</code>
        </div>

        <div className={styles.grid}>
          <a href="https://nextjs.org/docs" className={styles.card}>
            <strong>Documentation</strong>
            <p>Dive into the API surface and framework features.</p>
          </a>

          <a href="https://nextjs.org/learn" className={styles.card}>
            <strong>Learn</strong>
            <p>Walk through guided lessons and interactive exercises.</p>
          </a>

          <a
            href="https://github.com/vercel/next.js/tree/canary/examples"
            className={styles.card}
          >
            <strong>Examples</strong>
            <p>Browse real starter patterns you can adapt quickly.</p>
          </a>

          <a
            href="https://vercel.com/import?filter=next.js&utm_source=create-next-app&utm_medium=default-template&utm_campaign=create-next-app"
            className={styles.card}
          >
            <strong>Deploy</strong>
            <p>Ship the page when you are ready to put it on the web.</p>
          </a>
        </div>
      </main>

      <footer className={styles.footer}>
        <a
          href="https://vercel.com?utm_source=create-next-app&utm_medium=default-template&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          Built with Next.js and powered by{' '}
          <img src="/vercel.svg" alt="Vercel" className={styles.logo} />
        </a>
      </footer>
    </div>
  );
}
