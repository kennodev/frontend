import { Container } from "@/ui/Container";
import { PARTNERS } from "../content";
import styles from "./Partners.module.css";

export function Partners() {
  return (
    <Container>
      <section className={styles.partners} aria-label="Nos partenaires">
        <p className={styles.label}>Accompagné par</p>
        <ul className={styles.list}>
          {PARTNERS.map((partner) => (
            <li key={partner} className={styles.item}>
              {partner}
            </li>
          ))}
        </ul>
      </section>
    </Container>
  );
}
