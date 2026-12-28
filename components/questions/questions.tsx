import styles from "./questions.module.css";

const questions = [
  { q: "Do I need any equipment?", a: "No machines. A mat and a clear patch of floor about the size of a single bed are enough to start. If you own dumbbells, keep them nearby." },
  { q: "Can I ask for a female trainer?", a: "Yes. Tick the box in the booking form and we match you with a female trainer." },
  { q: "Is the first session really free?", a: "Yes, and there is nothing to pay when you book. Meet your buddy, try a session, then decide." },
  { q: "I haven't exercised in years. Is that okay?", a: "That is a very good reason to train at home. Your buddy starts from what you can do today and builds up slowly." },
  { q: "What if I have an injury or a health condition?", a: "Check with your doctor before you start, and tell us before the first visit so your trainer can plan around it." },
  { q: "Do you come to my area?", a: "We work in Ahmedabad. Write your area in the form, and we confirm on WhatsApp that a trainer can reach you." },
];

export function Questions() {
  return (
    <section className={`gutter ${styles.section}`} aria-labelledby="questions-title">
      <div className={styles.wrap}>
        <h2 id="questions-title" className={styles.title}>
          Asked at the door.
        </h2>
        <div>
          {questions.map(({ q, a }, i) => (
            <details key={q} className={styles.item} name="questions" open={i === 0}>
              <summary className={styles.question}>
                {q}
                <i aria-hidden />
              </summary>
              <p className={styles.answer}>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
