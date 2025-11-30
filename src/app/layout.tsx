import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'StartUpHubRuh - مجمع الشركات الناشئة',
  description: 'مساحة عمل مشتركة حديثة لرواد الأعمال والشركات الناشئة في الرياض',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
