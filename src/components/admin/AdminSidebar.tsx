import Link from 'next/link';
import { Package, FolderTree, Settings, ShoppingBag, LogOut } from 'lucide-react';
import styles from '../../app/admin/AdminLayout.module.css';

export default function AdminSidebar({ children }: { children: React.ReactNode }) {
    return (
        <div className={styles.adminContainer}>
            <aside className={styles.sidebar}>
                <div className={styles.sidebarHeader}>
                    <h2>Admin<span>Panel</span></h2>
                </div>
                <nav className={styles.sidebarNav}>
                    <Link href="/admin" className={styles.navItem}>
                        <ShoppingBag size={20} />
                        <span>Siparişler</span>
                    </Link>
                    <Link href="/admin/urunler" className={styles.navItem}>
                        <Package size={20} />
                        <span>Ürünler</span>
                    </Link>
                    <div className={styles.divider}></div>
                    <Link href="/" className={styles.navItem}>
                        <LogOut size={20} />
                        <span>Siteye Dön</span>
                    </Link>
                </nav>
            </aside>
            <main className={styles.mainContent}>
                {children}
            </main>
        </div>
    );
}
