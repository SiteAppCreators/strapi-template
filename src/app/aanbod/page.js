import styles from "./page.module.css";
import OfferPage from "@/components/pages/offer/OfferPage";

export const metadata = {
  title: 'Replace with title',
  description: 'Replace with description',
}

export default async function Offer() {
  return (
    <div className={styles.page}>
      <OfferPage />
    </div>
  );
}
