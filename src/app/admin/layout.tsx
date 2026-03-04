import { Inter } from 'next/font/google';
import '../globals.css';
import AdminSidebar from '@/components/admin/AdminSidebar';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className={inter.variable}>
            <AdminSidebar>{children}</AdminSidebar>
        </div>
    );
}
