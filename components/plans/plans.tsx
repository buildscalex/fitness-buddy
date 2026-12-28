import styles from "./plans.module.css";

const week = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** Sample plans. The owner sets the real ones, and the prices. */
const plans = [
  { count: 2, name: "Easy start", text: "For building the habit without turning your week upside down.", days: ["Mon", "Thu"] },
  { count: 3, name: "Steady", text: "A training day, then a rest day. A good rhythm for most goals.", days: ["Mon", "Wed", "Fri"] },
  { count: 5, name: "All in", text: "For when you already train and want someone to push you.", days: ["Mon", "Tue", "Wed", "Fri", "Sat"] },
];

/** Each plan is a week of doorbells. The lit ones are training days. */
export function Plans() {
  return (
    <section className={`gutter ${styles.section}`} aria-labelledby="plans-title">
      <div className={styles.wrap}>
        <h2 id="plans-title" className={styles.title}>
          How many times a week should we ring?
        </h2>
        <ul className={styles.list}>
          {plans.map(({ count, name, text, days }) => (
            <li key={name} className={styles.plan}>
              <p className={styles.count}>
                <b>{count}</b> days a week
              </p>
              <div className={styles.words}>
                <h3 className={styles.name}>{name}</h3>
                <p>{text}</p>
              </div>
              <div className={styles.week} aria-hidden>
                {week.map((day, i) => (
                  <span key={day} className={styles.day} data-on={days.includes(day)} style={{ "--i": i } as React.CSSProperties}>
                    <i />
                    {day}
                  </span>
                ))}
              </div>
              <p className={styles.price}>Price to be confirmed</p>
            </li>
          ))}
        </ul>
        <p className={styles.note}>These are sample plans, and you choose the days. Every plan starts with the free first session, so you can meet your buddy before you decide.</p>
      </div>
    </section>
  );
}
