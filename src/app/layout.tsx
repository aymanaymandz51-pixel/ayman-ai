
import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: 'Aymen AI - Futuristic Assistant',
  description: 'Ultra-modern AI mobile application UI',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased selection:bg-neon-blue/30 overflow-hidden">
        <main className="relative h-screen w-screen flex flex-col items-center justify-center p-0 md:p-10">
          {/* Mobile Frame Container (Simulating iPhone Mockup Perspective) */}
          <div className="relative w-full h-full max-w-[420px] max-h-[850px] shadow-[0_0_100px_rgba(102,153,255,0.15)] rounded-[3rem] border-[8px] border-zinc-900 overflow-hidden bg-neon-dark">
             {/* Metallic reflection overlay */}
            <div className="absolute inset-0 pointer-events-none border-[1px] border-white/10 rounded-[2.5rem] z-50"></div>
            {children}
          </div>
        </main>
        <Toaster />
      </body>
    </html>
  );
}
