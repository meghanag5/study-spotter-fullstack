import Providers from "./providers";
import Navbar from "../components/Navbar";
import "./globals.css";
import { FavoritesProvider } from "../context/FavoritesContext";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <FavoritesProvider>
            <div className="min-h-screen flex flex-col">
              <Navbar />
              <main className="flex-1">{children}</main>
            </div>
          </FavoritesProvider>
        </Providers>
      </body>
    </html>
  );
}