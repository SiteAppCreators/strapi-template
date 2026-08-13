import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "../components/utils/Providers";
import { CssBaseline } from '@mui/material';
import Navbar from "../components/globals/Navbar";
import Footer from "../components/globals/Footer";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <CssBaseline />
          <Navbar />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
