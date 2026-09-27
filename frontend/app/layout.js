import "./globals.css";
import { Toaster } from "react-hot-toast";
import Providers from "./providers";

export const metadata = {
  title: "DevFlow AI",
  description: "AI-powered developer collaboration platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          {children}
        </Providers>

        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
          }}
        />
      </body>
    </html>
  );
}