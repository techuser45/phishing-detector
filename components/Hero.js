import Link from "next/link";
import { ShieldAlert, Mail, FileText } from "lucide-react";
import styles from "./Hero.module.css";

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className="container">
                <div className={styles.content}>


                    <h1 className={styles.title}>
                        Phishing Detection <br />
                        <span className={styles.highlight}>System</span>
                    </h1>

                    <p className={styles.subtitle}>
                        A tool to analyze URLs, emails, and files for potential phishing threats.
                        Simple, fast, and secure analysis.
                    </p>

                    <div className={styles.actions}>
                        <button className="btn btn-primary">
                            <ShieldAlert size={18} style={{ marginRight: '8px' }} /> Scan Link
                        </button>
                        <button className="btn btn-outline" style={{ background: 'white' }}>
                            <Mail size={18} style={{ marginRight: '8px' }} /> Check Email
                        </button>
                        <button className="btn btn-outline" style={{ background: 'white' }}>
                            <FileText size={18} style={{ marginRight: '8px' }} /> Upload File
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
