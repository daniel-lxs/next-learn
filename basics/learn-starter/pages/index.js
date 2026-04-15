import Head from 'next/head';
import Image from 'next/image';
import styles from '../styles/Home.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Pink Next Starter</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        <div className={styles.hero}>
          <p className={styles.eyebrow}>Simple server, brighter mood</p>
          <h1 className={styles.title}>
            Simple Next.js,
            <span className={styles.titleAccent}> now in pink.</span>
          </h1>

          <p className={styles.description}>
            A softer starter page with a candy-colored glow, cleaner spacing,
            and quick links for the next thing you want to build.
          </p>

          <p className={styles.codeCallout}>
            Start editing <code>pages/index.js</code> to keep shaping it.
          </p>

          <div className={styles.actions}>
            <a
              href="https://nextjs.org/docs"
              className={styles.primaryAction}
              target="_blank"
              rel="noopener noreferrer"
            >
              Read the docs
            </a>
            <a
              href="https://nextjs.org/learn"
              className={styles.secondaryAction}
              target="_blank"
              rel="noopener noreferrer"
            >
              Start learning
            </a>
          </div>
        </div>

        <div className={styles.sectionHeading}>
          <p className={styles.sectionEyebrow}>Next steps</p>
          <h2 className={styles.sectionTitle}>Pick a direction</h2>
        </div>

        <div className={styles.grid}>
          <a
            href="https://nextjs.org/docs"
            className={styles.card}
            target="_blank"
            rel="noopener noreferrer"
          >
            <p className={styles.cardLabel}>Build faster</p>
            <h3>Documentation &rarr;</h3>
            <p>Reference the framework APIs and patterns as your app grows.</p>
          </a>

          <a
            href="https://nextjs.org/learn"
            className={styles.card}
            target="_blank"
            rel="noopener noreferrer"
          >
            <p className={styles.cardLabel}>Level up</p>
            <h3>Learn &rarr;</h3>
            <p>Work through the guided course when you want more structure.</p>
          </a>

          <a
            href="https://github.com/vercel/next.js/tree/canary/examples"
            className={styles.card}
            target="_blank"
            rel="noopener noreferrer"
          >
            <p className={styles.cardLabel}>Steal ideas</p>
            <h3>Examples &rarr;</h3>
            <p>Browse real starter patterns for dashboards, blogs, and more.</p>
          </a>

          <a
            href="https://vercel.com/import?filter=next.js&utm_source=create-next-app&utm_medium=default-template&utm_campaign=create-next-app"
            className={styles.card}
            target="_blank"
            rel="noopener noreferrer"
          >
            <p className={styles.cardLabel}>Ship later</p>
            <h3>Deploy &rarr;</h3>
            <p>Turn this bright little starter into a live site when ready.</p>
          </a>
        </div>
      </main>

      <footer className={styles.footer}>
        <a
          href="https://vercel.com?utm_source=create-next-app&utm_medium=default-template&utm_campaign=create-next-app"
          className={styles.footerLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          Powered by{' '}
          <Image
            src="/vercel.svg"
            alt="Vercel"
            className={styles.logo}
            width={72}
            height={16}
          />
        </a>
      </footer>
    </div>
  );
}
