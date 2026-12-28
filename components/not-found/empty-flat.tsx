import Link from "next/link";
import styles from "./empty-flat.module.css";

/** The door opens, but there is nobody inside. */
export function EmptyFlat() {
  return (
    <section className={`gutter ${styles.section}`}>
      <div className={styles.wrap}>
        <div className={styles.copy}>
          <h1 className={styles.title}>Wrong door. Nobody&rsquo;s home.</h1>
          <p className={styles.lead}>The page you wanted isn&rsquo;t here. Your buddy is waiting at the front door.</p>
          <Link href="/" className="push-button">
            Back to the front door
          </Link>
        </div>
        <div className={styles.stage} aria-hidden>
          <div className={styles.room}>
            <i className={styles.lamp} />
            <i className={styles.mat} />
          </div>
          <div className={styles.door}>
            <b>404</b>
            <i />
          </div>
        </div>
      </div>
    </section>
  );
}
