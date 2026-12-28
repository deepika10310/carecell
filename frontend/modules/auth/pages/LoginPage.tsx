"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { CarecellLogo } from "@/components/CarecellLogo";
import { login } from "@/modules/auth/api/auth";
import { getRoleHome } from "@/modules/auth/utils/roleRoutes";
import styles from "./LoginPage.module.css";

export function LoginPage() {
  const router = useRouter();
  const [notice, setNotice] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("");
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    try {
      const user = await login({
        email: String(formData.get("email")),
        password: String(formData.get("password")),
      });
      router.replace(getRoleHome(user.role));
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "We couldn't sign you in. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link className={styles.brand} href="/" aria-label="Carecell home">
          <CarecellLogo />
        </Link>
        <Link className={styles.returnLink} href="/">Back to Carecell <span aria-hidden="true">↗</span></Link>
      </header>

      <div className={styles.content}>
        <section className={styles.formPanel} aria-labelledby="login-heading">
          <div className={styles.formInner}>
            <span className={styles.eyebrow}>YOUR CARE, ALL IN ONE PLACE</span>
            <h1 id="login-heading">Welcome<br />back.</h1>
            <p className={styles.intro}>Sign in to continue to your Carecell account.</p>

            <form className={styles.form} onSubmit={handleSubmit} aria-busy={isSubmitting}>
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
              />

              <div className={styles.passwordLabel}>
                <label htmlFor="password">Password</label>
                <a href="mailto:hello@carecell.com?subject=Password%20help">Forgot password?</a>
              </div>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                required
              />

              <button
                className={styles.submitButton}
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Signing in…" : "Sign in"} <span aria-hidden="true">→</span>
              </button>
              {notice && <p className={styles.notice} role="status">{notice}</p>}
            </form>

            <p className={styles.signup}>
              New to Carecell? <Link href="/register">Create an account</Link>
            </p>
            <p className={styles.privacy}>
              <span aria-hidden="true">⌑</span> Your health information deserves thoughtful protection.
            </p>
          </div>
        </section>

        <aside className={styles.welcomePanel} aria-label="Carecell care promise">
          <div className={styles.orb} />
          <div className={styles.promiseCard}>
            <span className={styles.promiseMark} aria-hidden="true">✳</span>
            <span className={styles.promiseEyebrow}>CARE THAT CONNECTS</span>
            <p>More than a place to check in. <strong>A team that knows you, and care that moves with you.</strong></p>
            <div className={styles.promiseRule} />
            <span className={styles.promiseFoot}>WELCOME TO A MORE PERSONAL KIND OF CARE</span>
          </div>
          <div className={styles.floatingNote}>
            <span className={styles.noteIcon} aria-hidden="true">♡</span>
            <span>
              <strong>Here with you</strong>
              <small>Every step of the way</small>
            </span>
          </div>
          <span className={styles.decorRing} aria-hidden="true" />
        </aside>
      </div>
      <footer className={styles.footer}>
        <span>© {new Date().getFullYear()} Carecell Diagnostics</span>
        <span>CARE IN EVERY RESULT</span>
      </footer>
    </main>
  );
}
