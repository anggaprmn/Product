import axios from "axios";

const axiosClient = axios.create({
  baseURL: "https://admin-web.pupuk-kujang.co.id/api/v1/pemasaran/product",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

export default axiosClient;
5 — Layout & Theme (app/layout.js)
app/layout.js (Next App Router; global wrapper)


import "./../styles/globals.css";
import { ThemeProvider } from "next-themes";
import Header from "../components/Header";

export const metadata = {
  title: "Products App",
  description: "Daftar produk dengan fitur search & modal",
};
export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <ThemeProvider attribute="class">
          <div className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors">
            <Header />
            <main className="container mx-auto p-4">{children}</main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
