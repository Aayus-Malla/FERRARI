import "@fortawesome/fontawesome-free/css/all.min.css";
import BootstrapClient from './components/BootstrapClient';
import 'bootstrap/dist/css/bootstrap.min.css';
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Orbitron&family=Gruppo&family=Space+Grotesk&family=Poppins:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>
        <BootstrapClient />
        {children}
      </body>
    </html>
  );
}
