import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { FirebaseClientProvider } from '@/firebase/client-provider';
import { MobileNav } from '@/components/MobileNav';

export const metadata: Metadata = {
  title: 'أيمن AI - المنصة القانونية المتكاملة',
  description: 'نظام ذكاء اصطناعي مشفر لإدارة المكاتب القانونية وصياغة العقود',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Cairo:wght@400;600;700;900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-cairo antialiased selection:bg-blue-500/30 overflow-hidden bg-black">
        <FirebaseClientProvider>
          <main className="relative h-screen w-screen flex items-center justify-center p-0 sm:p-4 md:p-8">
            {/* Mobile-Centric Container */}
            <div className="relative w-full h-full sm:max-w-[420px] sm:max-h-[880px] sm:rounded-[3.5rem] sm:border-[12px] border-zinc-900 shadow-[0_0_100px_rgba(59,130,246,0.1)] overflow-hidden bg-[#05060B] flex flex-col">
              {/* Notch Simulation for Desktop Demo */}
              <div className="hidden sm:block absolute top-0 left-1/2 -translate-x-1/2 w-40 h-8 bg-zinc-900 rounded-b-3xl z-50"></div>
              
              {/* Content Area */}
              <div className="flex-1 relative flex flex-col overflow-hidden pb-20">
                {children}
              </div>
              
              {/* Mobile Bottom Navigation */}
              <MobileNav />

              {/* Mobile Home Indicator Simulation */}
              <div className="hidden sm:block absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-zinc-800 rounded-full z-50"></div>
            </div>
          </main>
        </FirebaseClientProvider>
        <Toaster />
      </body>
    </html>
  );
}
