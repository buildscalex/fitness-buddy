import { BuddyArt, type BuddyLook } from "./buddy-art";
import { Tilt } from "./tilt";
import styles from "./trainers.module.css";

const samples: { look: BuddyLook; title: string; text: string }[] = [
  { look: "strength", title: "Strength buddy", text: "For building muscle with safe, steady form." },
  { look: "women", title: "Women's fitness buddy", text: "A female trainer, for training at ease at home." },
  { look: "yoga", title: "Yoga buddy", text: "For stiff backs, tight hips and busy minds." },
  { look: "senior", title: "Senior fitness buddy", text: "Patient, gentle and never in a rush." },
];

const Tick = () => (
  <svg viewBox="0 0 24 24" aria-hidden>
    <circle cx="12" cy="12" r="12" fill="#b9f51d" />
    <path d="M7 12.500l3.500 3.500L17 9" fill="none" stroke="#24064f" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Sample trainer cards, shaped like the ID badge a visitor shows at the society gate. */
export function Trainers() {
  return (
    <section className={styles.section} aria-labelledby="trainers-title">
      <div className={`gutter ${styles.head}`}>
        <h2 id="trainers-title" className={styles.title}>
          Know who&rsquo;s at the door before the bell rings.
        </h2>
        <p className={styles.lead}>
          You see your trainer&rsquo;s profile before the first visit. These four are samples. Real names, photos and certificates go here once the team is confirmed.
        </p>
      </div>
      <div className={styles.rail} aria-hidden />
      <div className={styles.scroller} role="region" aria-label="Sample trainer profiles" tabIndex={0}>
        <ul className={styles.row}>
          {samples.map(({ look, title, text }) => (
            <li key={look} className={styles.item} data-look={look}>
              <Tilt className={styles.tilt}>
                <article className={styles.badge}>
                  <div className={styles.portrait}>
                    <BuddyArt look={look} />
                    <span className={styles.sample}>Sample profile</span>
                  </div>
                  <div className={styles.words}>
                    <h3 className={styles.name}>{title}</h3>
                    <p>{text}</p>
                    <ul className={styles.checks}>
                      <li>
                        <Tick /> Certified
                      </li>
                      <li>
                        <Tick /> ID-checked
                      </li>
                    </ul>
                  </div>
                </article>
              </Tilt>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
