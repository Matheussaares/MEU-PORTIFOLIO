import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from 'next/link';
import "./globals.css"; // Este arquivo já carrega o Tailwind

// Sua configuração de fontes (mantida)
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portfólio de Matheus",
  description: "Meu portfólio pessoal com Next.js e GitHub API",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      {/* Aplicando as fontes Geist no body */}
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        
        {/* Usando classes do Tailwind para o layout */}
        <header className="sticky top-0 z-10 w-full border-b backdrop-blur-md bg-white/70 dark:bg-gray-900/70 border-gray-200 dark:border-gray-800">
          <nav className="flex items-center justify-between max-w-4xl p-4 mx-auto">
            <Link href="/" className="text-xl font-bold text-gray-900 dark:text-gray-100">
              Meu Portfólio
            </Link>
            <div className="flex items-center gap-4 text-sm font-medium text-gray-600 dark:text-gray-300">
              <Link href="/" className="transition-colors hover:text-blue-600">Home</Link>
              <Link href="/sobre" className="transition-colors hover:text-blue-600">Sobre</Link>
              <Link href="/projetos" className="transition-colors hover:text-blue-600">Projetos</Link>
              <Link href="/experiencia-academica" className="transition-colors hover:text-blue-600">Acadêmico</Link>
              <Link href="/experiencia-profissional" className="transition-colors hover:text-blue-600">Profissional</Link>
            </div>
          </nav>
        </header>

        {/* O 'children' agora é renderizado diretamente 
            e será envolvido pelo template.tsx */}
        {children}

        <footer className="py-10 mt-20 text-center border-t border-gray-200 dark:border-gray-800">
          <p className="text-sm text-gray-500">
            © 2025 - Desenvolvido com Next.js e Tailwind CSS
          </p>
        </footer>

      </body>
    </html>
  );
}