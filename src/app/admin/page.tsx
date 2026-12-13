import type { Metadata } from 'next';
import AdminDashboard from '@/components/AdminDashboard';

export const metadata: Metadata = {
  title: 'Admin CMS | Nookspace',
  description: 'Nookspace portfolio content management, WebP image optimizer, and Supabase records dashboard.',
  robots: {
    index: false,
    follow: false
  }
};

export default function AdminPage() {
  return <AdminDashboard />;
}
