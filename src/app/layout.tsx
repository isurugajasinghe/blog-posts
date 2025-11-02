import type { Metadata } from "next";
import { StoreProvider } from "@/infrastructure/store";
import Footer from "@/presentation/components/Footer";
import "antd/dist/reset.css";
import "./globals.scss";
import styles from './layout.module.scss';


export const metadata: Metadata = {
  title: "Blog Posts",
  description: "Blog posts application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <div className={styles.pageContainer}>
            {children}
            <Footer />
          </div>
        </StoreProvider>
      </body>
    </html>
  );
}
