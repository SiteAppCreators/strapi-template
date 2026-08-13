import { Grid, Typography } from "@mui/material";
import styles from "./page.module.css";
import ConstructionIcon from '@mui/icons-material/Construction';
import AboutPage from "@/components/pages/about/AboutPage";

export const metadata = {
  title: 'Replace with title',
  description: 'Replace with description',
}

export default function AboutUs() {
  return (
    <div className={styles.page}>
      <AboutPage />
    </div>
  );
}
