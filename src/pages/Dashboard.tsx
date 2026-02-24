import { useEffect } from "react";
import BookManagement from "../components/BookManagement";
import { syncBooks } from "../sync/syncService";
import AppLayout from "../layout/AppLayout";

export default function Dashboard() {
  useEffect(() => {
    window.addEventListener("online", syncBooks);
  }, []);

  return (
    // <div style={styles.page}>
    <>
      <AppLayout>
        <BookManagement />
      </AppLayout>
    </>
    // </div>
  );
}