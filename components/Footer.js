import Link from "next/link";
import { ShieldCheck, Github } from "lucide-react";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.content}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <span>Phishing Detector</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
