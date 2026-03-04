import Link from 'next/link';
import { ShoppingCart, User, Search, Menu, LogIn } from 'lucide-react';
import styles from './Navbar.module.css';
import { Button } from '../ui/Button';
import CartDrawer from '../cart/CartDrawer';
import { getCategories } from '@/lib/api';
import UserMenu from './UserMenu';

export const Navbar = async () => {
    const categories = await getCategories();

    return (
        <header className={styles.header}>
            <div className={`container ${styles.navContainer}`}>
                <div className={styles.left}>
                    <button className={styles.mobileMenu}>
                        <Menu size={24} />
                    </button>
                    <Link href="/" className={styles.logo}>
                        Olta<span style={{ color: 'var(--accent-color)' }}>cı</span>
                    </Link>
                    <nav className={styles.desktopNav}>
                        {categories.map(cat => (
                            <Link key={cat.id} href={`/kategori/${cat.slug}`}>
                                {cat.name}
                            </Link>
                        ))}
                    </nav>
                </div>

                <div className={styles.right}>
                    <div className={styles.search}>
                        <Search size={20} className={styles.searchIcon} />
                        <input type="text" placeholder="Ürün ara..." className={styles.searchInput} />
                    </div>
                    <div className={styles.actions}>
                        <UserMenu />
                        <CartDrawer />
                    </div>
                </div>
            </div>
        </header>
    );
};
