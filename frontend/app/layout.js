import './globals.css';

export const metadata = {
  title: 'DeepClean — Home services at your doorstep',
  description:
    'Book cleaning, salon, repairs, pest control and more at your home — trusted professionals, transparent pricing.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-gray-900 antialiased">{children}</body>
    </html>
  );
}
