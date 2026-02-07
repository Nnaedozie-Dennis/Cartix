// // src/app/layout.tsx
// import type { Metadata } from 'next';
// import { Inter } from 'next/font/google';
// import './globals.css';
// import Header from '@/components/header/header';

// const inter = Inter({ subsets: ['latin'] });

// export const metadata: Metadata = {
//   title: 'Multi-Vendor E-Commerce Platform',
//   description: 'Shop from trusted vendors with secure payments and AI-powered features.',
// };

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en">
//       <body className={`${inter.className} bg-[#F3F4F6] text-[#1F2937]`}>
//         <Header />
//         <main className="container mx-auto px-4 py-8">{children}</main>
//       </body>
//     </html>
//   );
// }








// src/app/layout.tsx (updates only)
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/header/header';
import { QueryProvider } from '@/lib/api/QueryProvider';  // Add this
import Footer from '@/components/footer/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Multi-Vendor E-Commerce Platform',
  description: 'Shop from trusted vendors with secure payments and AI-powered features.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 text-gray-900`}>
        <QueryProvider>  {/* Add wrapper */}
          <Header />
          <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">{children}</main>
          <Footer />  {/* Add footer */}
        </QueryProvider>
      </body>
    </html>
  );
}
