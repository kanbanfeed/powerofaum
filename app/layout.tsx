import { AuthProvider } from '../context/AuthContext';
import './globals.css';

export const metadata = {
  title: 'PowerOfAum - Spiritual Growth & Mindfulness',
  description: 'Discover inner peace and spiritual growth through ancient wisdom and modern practices.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}