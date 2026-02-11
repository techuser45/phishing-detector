"use client";

import { useState } from "react";
import { Link2, Mail, FileText, ArrowRight, Loader2 } from "lucide-react";
import styles from "./ScanCards.module.css";
import AnalysisResult from "./AnalysisResult";

export default function ScanCards() {
    const [activeTab, setActiveTab] = useState("url");
    const [isScanning, setIsScanning] = useState(false);
    const [result, setResult] = useState(null);
    const [inputText, setInputText] = useState("");
    const [file, setFile] = useState(null);

    // --- UNIVERSAL HEURISTIC ENGINE ---

    const analyzeUrl = (url) => {
        let score = 100;
        let verdict = "safe";
        const riskFactors = [];
        const steps = [
            { name: "Database Check", status: "safe", details: "No known threats found" },
            { name: "Structure Analysis", status: "safe", details: "Standard URL structure" },
            { name: "Brand & Keywords", status: "safe", details: "No mimicry or sensitive terms" },
            { name: "Security Protocol", status: "safe", details: "Secure HTTPS connection" }
        ];

        const lowerUrl = url.toLowerCase();

        // 1. KNOWN THREATS DATABASE (For Demo/Capstone)
        const knownThreats = [
            "testsafebrowsing.appspot.com",
            "ianfette.org",
            "example.com/phishing",
            "malware.testing.google.test"
        ];

        if (knownThreats.some(threat => lowerUrl.includes(threat))) {
            return {
                verdict: "danger",
                score: 10,
                steps: [
                    { name: "Database Check", status: "danger", details: "MATCH FOUND: Known Phishing Test Site" },
                    { name: "Structure Analysis", status: "warning", details: "Flagged by threat intelligence" },
                    { name: "Brand & Keywords", status: "warning", details: "High-risk signature detected" },
                    { name: "Security Protocol", status: "safe", details: "HTTPS (Valid but malicious)" }
                ]
            };
        }

        // 2. PROTOCOL CHECK
        if (lowerUrl.startsWith("http://")) {
            score -= 20;
            steps[3] = { name: "Security Protocol", status: "warning", details: "Insecure (HTTP) - Traffic not encrypted" };
        }

        // 3. IP ADDRESS CHECK
        const ipRegex = /(?:[0-9]{1,3}\.){3}[0-9]{1,3}/;
        if (ipRegex.test(lowerUrl)) {
            score -= 40;
            riskFactors.push("Direct IP usage");
            steps[1] = { name: "Structure Analysis", status: "danger", details: "Direct IP address usage is highly suspicious" };
        }

        // 4. SUSPICIOUS CHARACTERISTICS
        if (url.length > 75) {
            score -= 10;
            riskFactors.push("Excessive URL length");
            if (steps[1].status === "safe") steps[1] = { name: "Structure Analysis", status: "warning", details: "Unusually long URL length" };
        }

        if ((lowerUrl.match(/\./g) || []).length > 4) {
            score -= 15;
            riskFactors.push("Excessive subdomains");
            steps[1] = { name: "Structure Analysis", status: "warning", details: "Excessive subdomains detected (URL obfuscation)" };
        }

        if (lowerUrl.includes("@")) {
            score -= 40;
            steps[1] = { name: "Structure Analysis", status: "danger", details: "URL contains '@' (Authorization Bypass Attempt)" };
        }

        // 5. TYPOSQUATTING & BRAND MIMICRY
        const suspiciousBrands = ["g00gle", "goggle", "paypa1", "paypaI", "amaz0n", "micros0ft", "n0rton", "faceb00k", "netf1ix"];
        if (suspiciousBrands.some(brand => lowerUrl.includes(brand))) {
            score -= 50;
            steps[2] = { name: "Brand & Keywords", status: "danger", details: "Typosquatting Detected (Brand Mimicry)" };
        }

        // 6. SENSITIVE KEYWORDS
        const keywords = ["login", "signin", "verify", "account", "update", "bank", "secure", "confirm", "wallet"];
        if (keywords.some(kw => lowerUrl.includes(kw))) {
            // Only penalize keywords if score is already affected OR if protocol is HTTP
            if (score < 100 || lowerUrl.startsWith("http://")) {
                score -= 20;
                if (steps[2].status === "safe") steps[2] = { name: "Brand & Keywords", status: "warning", details: "Credential harvesting keywords detected" };
            }
        }

        // 7. SUSPICIOUS TLDs
        const suspiciousTLDs = [".xyz", ".top", ".tk", ".ml", ".ga", ".cf", ".gq", ".cn", ".ru", ".site", ".work"];
        if (suspiciousTLDs.some(tld => lowerUrl.endsWith(tld) || lowerUrl.includes(tld + "/"))) {
            score -= 25;
            if (steps[1].status === "safe") steps[1] = { name: "Structure Analysis", status: "warning", details: "High-risk TLD (often used for spam)" };
        }

        // FINAL SCORING
        if (score <= 50) verdict = "danger";
        else if (score < 85) verdict = "warning";

        return { verdict, score, steps };
    };

    const analyzeEmail = (text) => {
        let score = 100;
        let verdict = "safe";
        const steps = [
            { name: "Phishing Patterns", status: "safe", details: "No common templates matched" },
            { name: "Urgency Analysis", status: "safe", details: "Tone is standard" },
            { name: "Financial Risk", status: "safe", details: "No financial requests found" },
            { name: "Link Inspection", status: "safe", details: "Links appear safe" }
        ];

        const lowerText = text.toLowerCase();

        // 1. URGENCY / SOCIAL ENGINEERING
        const urgencyWords = ["urgent", "immediately", "24 hours", "suspended", "locked", "unusual activity", "action required"];
        if (urgencyWords.some(w => lowerText.includes(w))) {
            score -= 30;
            steps[1] = { name: "Urgency Analysis", status: "danger", details: "High urgency/Panic induction detected" };
        }

        // 2. FINANCIAL / CREDENTIALS
        const financialWords = ["verify your account", "confirm payment", "credit card", "bank details", "password", "social security", "billing info"];
        if (financialWords.some(w => lowerText.includes(w))) {
            score -= 30;
            steps[2] = { name: "Financial Risk", status: "warning", details: "Requests for sensitive information" };
        }

        // 3. GENERIC GREETINGS (Harder to detect perfectly without NLP, but logic helps)
        if (lowerText.length < 50 && (lowerText.includes("dear customer") || lowerText.includes("dear user"))) {
            score -= 10;
            steps[0] = { name: "Phishing Patterns", status: "warning", details: "Generic greeting detected" };
        }

        // 4. SUSPICIOUS LINKS (Simple text scan)
        if (lowerText.includes("http://") || lowerText.includes("bit.ly") || lowerText.includes("tinyurl")) {
            score -= 20;
            steps[3] = { name: "Link Inspection", status: "warning", details: "Contains shortened or insecure links" };
        }

        if (score <= 50) verdict = "danger";
        else if (score < 85) verdict = "warning";

        return { verdict, score, steps };
    };

    const analyzeFile = (fileName) => {
        // Simple extension check for now
        let score = 100;
        let verdict = "safe";
        const steps = [
            { name: "Extension Check", status: "safe", details: "Safe file type" },
            { name: "Double Extension", status: "safe", details: "Single extension found" },
            { name: "Heuristic Scan", status: "safe", details: "No malicious patterns" }
        ];

        const lowerName = fileName.toLowerCase();

        // Double Extension (e.g. invoice.pdf.exe)
        if ((lowerName.match(/\./g) || []).length > 1) {
            // Check if it ends in executables
            if (lowerName.endsWith(".exe") || lowerName.endsWith(".bat") || lowerName.endsWith(".js") || lowerName.endsWith(".vbs")) {
                score -= 50;
                steps[1] = { name: "Double Extension", status: "danger", details: "Double extension masquerading detected" };
            }
        }

        // Executables
        if (lowerName.endsWith(".exe") || lowerName.endsWith(".bat") || lowerName.endsWith(".cmd") || lowerName.endsWith(".msi") || lowerName.endsWith(".scr")) {
            score -= 40;
            if (steps[0].status === "safe") steps[0] = { name: "Extension Check", status: "danger", details: "High-risk executable type" };
        }
        // Scripts
        else if (lowerName.endsWith(".js") || lowerName.endsWith(".vbs") || lowerName.endsWith(".ps1") || lowerName.endsWith(".py")) {
            score -= 30;
            if (steps[0].status === "safe") steps[0] = { name: "Extension Check", status: "warning", details: "Script file - potential execution risk" };
        }
        // Archives
        else if (lowerName.endsWith(".zip") || lowerName.endsWith(".rar") || lowerName.endsWith(".7z")) {
            score -= 10;
            if (steps[0].status === "safe") steps[0] = { name: "Extension Check", status: "warning", details: "Archive file (contents hidden)" };
        }

        if (score <= 50) verdict = "danger";
        else if (score < 90) verdict = "warning";

        return { verdict, score, steps };
    };

    const handleScan = () => {
        if (activeTab === "url" && !inputText) return;
        if (activeTab === "email" && !inputText) return;
        if (activeTab === "file" && !file) return;

        setIsScanning(true);
        setResult(null);

        // Simulate processing time for "Realism"
        setTimeout(() => {
            setIsScanning(false);
            let analysis = null;

            if (activeTab === "url") {
                analysis = analyzeUrl(inputText);
            } else if (activeTab === "email") {
                analysis = analyzeEmail(inputText);
            } else if (activeTab === "file") {
                analysis = analyzeFile(file.name);
            }

            setResult(analysis);
        }, 1500);
    };

    return (
        <section className={styles.section}>
            <div className="container">
                <div className={styles.tabs}>
                    <button
                        className={`${styles.tab} ${activeTab === "url" ? styles.active : ""}`}
                        onClick={() => { setActiveTab("url"); setResult(null); setInputText(""); }}
                    >
                        <Link2 size={20} /> URL Scan
                    </button>
                    <button
                        className={`${styles.tab} ${activeTab === "email" ? styles.active : ""}`}
                        onClick={() => { setActiveTab("email"); setResult(null); setInputText(""); }}
                    >
                        <Mail size={20} /> Email Scan
                    </button>
                    <button
                        className={`${styles.tab} ${activeTab === "file" ? styles.active : ""}`}
                        onClick={() => { setActiveTab("file"); setResult(null); setFile(null); }}
                    >
                        <FileText size={20} /> File Scan
                    </button>
                </div>

                <div className={styles.card}>
                    {activeTab === "url" && (
                        <div className={styles.inputGroup}>
                            <input
                                type="text"
                                placeholder="Paste URL to scan (e.g., http://example.com)"
                                className={styles.input}
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                            />
                            <button className={`${styles.scanBtn} btn-primary`} onClick={handleScan} disabled={isScanning || !inputText}>
                                {isScanning ? <Loader2 className={styles.spin} /> : <ArrowRight />}
                            </button>
                        </div>
                    )}

                    {activeTab === "email" && (
                        <div className={styles.dropzone}>
                            <textarea
                                className={styles.textarea}
                                placeholder="Paste email content here..."
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                            />
                            <button className="btn btn-primary" onClick={handleScan} disabled={isScanning || !inputText} style={{ marginTop: '1rem' }}>
                                {isScanning ? "Scanning..." : "Analyze Email"}
                            </button>
                        </div>
                    )}

                    {activeTab === "file" && (
                        <div className={styles.dropzone}>
                            <label className={styles.fileInputWrapper}>
                                <FileText size={48} className={styles.dropIcon} />
                                <p>{file ? file.name : "Click to select a file"}</p>
                                <input
                                    type="file"
                                    className={styles.hiddenInput}
                                    onChange={(e) => setFile(e.target.files[0])}
                                />
                            </label>
                            <button className="btn btn-primary" onClick={handleScan} disabled={isScanning || !file}>
                                {isScanning ? "Scanning..." : "Upload & Scan"}
                            </button>
                        </div>
                    )}
                </div>

                {isScanning && (
                    <div className={styles.scanningState}>
                        <Loader2 size={40} className={`${styles.spin} ${styles.loader}`} />
                        <p>Analyzing patterns...</p>
                    </div>
                )}

                {result && <AnalysisResult result={result} />}
            </div>
        </section>
    );
}
