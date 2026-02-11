"use client";

import { useState } from "react";
import styles from "./Feedback.module.css";

export default function Feedback() {
    const [rating, setRating] = useState("");
    const [comment, setComment] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!rating) return;
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div className={styles.container}>
                <div className={styles.card}>
                    <h1>Feedback Received</h1>
                    <p>Thank you for your suggestions. Your input helps us improve the detection logic.</p>
                    <button className="btn btn-primary" onClick={() => { setSubmitted(false); setRating(""); setComment(""); }}>
                        Submit Another Feedback
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>Project Feedback</h1>
                <p className={styles.subtitle}>Please share your thoughts on the detection tool.</p>
            </header>

            <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                    <label>How was your experience?</label>
                    <div className={styles.emojiGroup}>
                        {[
                            { val: "1", icon: "☹️", label: "Did not like" },
                            { val: "3", icon: "😐", label: "Neutral" },
                            { val: "5", icon: "🙂", label: "Liked it" }
                        ].map((item) => (
                            <button
                                key={item.val}
                                type="button"
                                className={`${styles.emojiButton} ${rating === item.val ? styles.activeEmoji : ""}`}
                                onClick={() => setRating(item.val)}
                                title={item.label}
                            >
                                <span className={styles.emojiIcon}>{item.icon}</span>
                                <span className={styles.emojiLabel}>{item.label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                <div className={styles.formGroup}>
                    <label>Your Suggestions:</label>
                    <textarea
                        className={styles.textarea}
                        placeholder="How can we improve this detector?"
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        required
                    />
                </div>

                <button
                    className="btn btn-primary"
                    type="submit"
                    disabled={!rating}
                    style={{ width: '100%' }}
                >
                    Submit Feedback
                </button>
            </form>
        </div>
    );
}
