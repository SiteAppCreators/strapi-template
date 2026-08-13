import styles from "./page.module.css";
import HomePage from "@/components/pages/home/HomePage";

export const dynamic = 'force-static';

export const metadata = {
  title: 'Replace with title',
  description: 'Replace with description',
}

export default async function Home() {
  return (
    <div className={styles.page}>
      <HomePage/>
    </div>
  );
}
