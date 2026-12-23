import styles from "./doorbell-hero.module.css";

const leaves = Array.from({ length: 13 }, (_, i) => {
  const x = 14 + i * 31;
  return { x, y: 8 + Math.abs(Math.sin((i / 12) * Math.PI * 3)) * 13, flower: i % 2 === 0 };
});

/** The leaf garland that hangs over front doors in Gujarat. It sways when the bell rings. */
export function Toran() {
  return (
    <svg className={styles.toran} viewBox="0 0 400 78" aria-hidden>
      <polyline points={leaves.map((l) => `${l.x},${l.y}`).join(" ")} fill="none" stroke="#24064f" strokeWidth="3" strokeLinejoin="round" />
      {leaves.map((l, i) => (
        <g key={l.x} transform={`translate(${l.x} ${l.y})`}>
          <g className={styles.leaf} style={{ animationDelay: `${Math.abs(i - 1) * 45}ms` }}>
            <path d="M0 0C12 10 12 30 0 46C-12 30-12 10 0 0Z" fill="#8cc600" />
            <path d="M0 6V38" stroke="#6d9a00" strokeWidth="2" strokeLinecap="round" />
            {l.flower && (
              <>
                <circle r="10" fill="#fff" />
                <circle r="4.5" fill="#9a5bff" />
              </>
            )}
          </g>
        </g>
      ))}
    </svg>
  );
}
