import styles from "./lobby-board.module.css";

/** The real details come from the owner, so nothing here is invented. */
const rows = [
  { name: "WhatsApp", text: "The team's number goes here" },
  { name: "Areas", text: "Ahmedabad. The full list of areas goes here" },
  { name: "Visiting hours", text: "The first and last session times go here" },
  { name: "Instagram", text: "The team's page goes here" },
];

/** Contact details on a board like the one in a building's lobby. */
export function LobbyBoard() {
  return (
    <section className={`gutter ${styles.section}`} aria-labelledby="lobby-title">
      <div className={styles.wrap}>
        <h2 id="lobby-title" className={styles.title}>
          Prefer to talk first?
        </h2>
        <div className={styles.board}>
          <dl>
            {rows.map(({ name, text }) => (
              <div key={name} className={styles.row}>
                <dt>{name}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p className={styles.note}>This is a demo, so these details wait for Fitness Buddy to confirm them.</p>
      </div>
    </section>
  );
}
