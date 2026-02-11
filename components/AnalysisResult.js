import { Share2, AlertTriangle, CheckCircle, Shield, ChevronDown } from "lucide-react";
import styles from "./AnalysisResult.module.css";

export default function AnalysisResult({ result }) {
    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div>
                    <h3 className={styles.title}>Analysis Complete</h3>
                    <p className={styles.date}>{new Date().toLocaleString()}</p>
                </div>
                <div className={`${styles.verdict} ${result.verdict === 'safe' ? styles.safe : styles.danger}`}>
                    <Shield size={20} />
                    {result.verdict === 'safe' ? "Safe to Open" : "Threat Detected"}
                </div>
            </div>

            <div className={styles.scoreContainer}>
                <div className={styles.scoreCircle}>
                    <svg viewBox="0 0 36 36" className={styles.circularChart}>
                        <path className={styles.circleBg} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                        <path className={styles.circle} strokeDasharray={`${result.score}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                    </svg>
                    <div className={styles.percentage}>
                        <span className={styles.number}>{result.score}</span>
                        <span className={styles.label}>Safety Score</span>
                    </div>
                </div>
            </div>

            <div className={styles.timeline}>
                {result.steps.map((step, index) => (
                    <div key={index} className={styles.step}>
                        <div className={styles.stepIcon}>
                            {step.status === 'safe' ? <CheckCircle className={styles.success} size={20} /> :
                                step.status === 'warning' ? <AlertTriangle className={styles.warning} size={20} /> :
                                    <AlertTriangle className={styles.dangerIcon} size={20} />}
                        </div>
                        <div className={styles.stepContent}>
                            <h4>{step.name}</h4>
                            <p>{step.details}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className={styles.footer}>
                <button className="btn btn-primary" style={{ width: '100%' }}>View Detailed Report</button>
            </div>
        </div>
    );
}
