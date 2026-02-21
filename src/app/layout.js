// Google Fonts removed due to build restrictions
import { AuthProvider } from "@/context/AuthContext";
import "./globals.css";

const inter = { variable: "font-sans" };
const poppins = { variable: "font-serif" };

export const metadata = {
  title: "Daffodil Entrepreneurs Club",
  description: "Official Website of Daffodil Entrepreneurs Club",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${poppins.variable} antialiased`}
        suppressHydrationWarning
      >
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
