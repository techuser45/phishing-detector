"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ShieldCheck } from "lucide-react";
import styles from "./Navbar.module.css";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className={styles.navbar}>
            <div className="container">
                <div className={styles.navContainer}>
                    <Link href="/" className={styles.logo}>
                        <div className={styles.iconWrapper}>
                            <ShieldCheck className={styles.logoIcon} size={24} />
                        </div>
                        <span>Phishing Detector</span>
                    </Link>

                    <div className={`${styles.navLinks} ${isOpen ? styles.active : ""}`}>
                        <Link href="/what-is-phishing" className={styles.link} onClick={() => setIsOpen(false)}>What is Phishing?</Link>
                        <Link href="/about" className={styles.link} onClick={() => setIsOpen(false)}>About Us</Link>
                        <Link href="/feedback" className={styles.link} onClick={() => setIsOpen(false)}>Feedback</Link>
                    </div>

                    <button className={styles.menuBtn} onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>
        </nav>
    );
}
