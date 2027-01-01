"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { getCurrentUser, registerDoctor } from "@/modules/auth/api/auth";
import type { DoctorRegistrationDetails } from "@/modules/auth/types/auth";
import { getRoleHome } from "@/modules/auth/utils/roleRoutes";
import styles from "./AdminUserAccessPage.module.css";

const emptyDetails: DoctorRegistrationDetails = { doctor_id: "", full_name: "", email: "", password: "" };

export function AdminUserAccessPage() {
  const router = useRouter();
  const [isCheckingAccess, setIsCheckingAccess] = useState(true);
  const [details, setDetails] = useState<DoctorRegistrationDetails>(emptyDetails);
  const [message, setMessage] = useState("");
  const [hasError, setHasError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let isCurrent = true;

    async function verifyAdmin() {
      try {
        const user = await getCurrentUser();
        if (!isCurrent) return;
        if (user.role !== "Admin") {
          router.replace(getRoleHome(user.role));
          return;
        }
      } catch {
        if (isCurrent) router.replace("/login");
      } finally {
        if (isCurrent) setIsCheckingAccess(false);
      }
    }

    void verifyAdmin();
    return () => {
      isCurrent = false;
    };
  }, [router]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setHasError(false);
    setIsSubmitting(true);

    try {
      const doctor = await registerDoctor(details);
      setMessage(`Doctor account created for ${doctor.full_name}.`);
      setDetails(emptyDetails);
    } catch (error) {
      setHasError(true);
      setMessage(error instanceof Error ? error.message : "Unable to create the doctor account.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isCheckingAccess) {
    return <main className={styles.loading} aria-live="polite" aria-busy="true">Checking administrator access…</main>;
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link className={styles.backLink} href="/admin">← Back to Admin dashboard</Link>
        <span className={styles.adminBadge}>Admin</span>
      </header>

      <section className={styles.content} aria-labelledby="user-access-title">
        <span className={styles.eyebrow}>ADMINISTRATION · USER ACCESS</span>
        <h1 id="user-access-title">Register a doctor</h1>
        <p className={styles.intro}>Create a doctor account for your care team. Share the temporary password with the doctor through a secure channel.</p>

        <form className={styles.form} onSubmit={handleSubmit}>
          <label htmlFor="doctor-id">Doctor ID</label>
          <input
            id="doctor-id"
            name="doctor_id"
            autoComplete="off"
            maxLength={64}
            required
            value={details.doctor_id}
            onChange={(event) => setDetails({ ...details, doctor_id: event.target.value })}
          />

          <label htmlFor="doctor-name">Full name</label>
          <input
            id="doctor-name"
            name="full_name"
            autoComplete="name"
            maxLength={120}
            required
            value={details.full_name}
            onChange={(event) => setDetails({ ...details, full_name: event.target.value })}
          />

          <label htmlFor="doctor-email">Email</label>
          <input
            id="doctor-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={320}
            required
            value={details.email}
            onChange={(event) => setDetails({ ...details, email: event.target.value })}
          />

          <label htmlFor="doctor-password">Temporary password</label>
          <input
            id="doctor-password"
            name="password"
            type="password"
            autoComplete="new-password"
            minLength={12}
            maxLength={128}
            required
            value={details.password}
            onChange={(event) => setDetails({ ...details, password: event.target.value })}
          />
          <span className={styles.passwordHint}>Use at least 12 characters.</span>

          <button className={styles.submitButton} type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Creating account…" : "Create doctor account"}
          </button>
          {message && <p className={hasError ? styles.error : styles.success} role={hasError ? "alert" : "status"}>{message}</p>}
        </form>
      </section>
    </main>
  );
}
