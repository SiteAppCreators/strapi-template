import styles from "./page.module.css";
import ContactPage from "@/components/pages/contact/ContactPage";


export const metadata = {
  title: 'Replace with title',
  description: 'Replace with description',
}

export default function Contact() {
  return (
    <div className={styles.page}>
      <ContactPage />
    </div>
  );
}
