"use client";
import ResponseModalForAccount from "@/components/Response/ResponseModalForAccount/ResponseModalForAccount";
import Filter from "@/components/UI/Filter/Filter";
import { useState } from "react";
import styles from "./page.module.scss";

export default function SearchResume() {
  const [showResponseModalAccount, setShowResponseModalAccount] =
    useState(false);

  return (
    <main className={styles.main}>
      <div className={styles.filter}>
        <Filter isBig={true} forResume={true} />
      </div>

      <div className={styles.new}>Новые резюме</div>
      <div className={styles.container}>
        <aside>Асайд</aside>
        <button onClick={() => setShowResponseModalAccount(true)}>
          SearchResume
        </button>
        {showResponseModalAccount && (
          <ResponseModalForAccount
            onClose={() => setShowResponseModalAccount(false)}
          />
        )}
      </div>
    </main>
  );
}
