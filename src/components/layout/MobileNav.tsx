'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronRight } from 'lucide-react';
import styles from './Navbar.module.css';

interface Category {
    id: string;
    name: string;
    slug: string;
}

export default function MobileNav({ categories }: { categories: Category[] }) {
    const [isOpen, setIsOpen] = useState(false);

    // Sayfa değiştiğinde menüyü kapat
    useEffect(() => {
        setIsOpen(false);
    }, []);

    // Body scroll engelleme
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isOpen]);

    return (
        <>
            <button
                className={styles.mobileMenu}
                onClick={() => setIsOpen(true)}
                aria-label="Menüyü Aç"
            >
                <Menu size={24} />
            </button>

            {/* Backdrop */}
            {isOpen && (
                <div
                    className={styles.mobileBackdrop}
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Sidebar */}
            <div className={`${styles.mobileSidebar} ${isOpen ? styles.mobileSidebarOpen : ''}`}>
                <div className={styles.mobileSidebarHeader}>
                    <span className={styles.logo}>
                        Olta<span style={{ color: 'var(--accent-color)' }}>cı</span>
                    </span>
                    <button
                        className={styles.closeBtn}
                        onClick={() => setIsOpen(false)}
                        aria-label="Menüyü Kapat"
                    >
                        <X size={24} />
                    </button>
                </div>

                <nav className={styles.mobileNavLinks}>
                    <div className={styles.mobileNavTitle}>KATEGORİLER</div>
                    {categories.map(cat => (
                        <Link
                            key={cat.id}
                            href={`/kategori/${cat.slug}`}
                            className={styles.mobileNavLink}
                            onClick={() => setIsOpen(false)}
                        >
                            <span>{cat.name}</span>
                            <ChevronRight size={16} />
                        </Link>
                    ))}

                    <div className={styles.mobileNavDivider} />

                    <Link
                        href="/"
                        className={styles.mobileNavLink}
                        onClick={() => setIsOpen(false)}
                    >
                        <span>Ana Sayfa</span>
                    </Link>
                </nav>

                <div className={styles.mobileSidebarFooter}>
                    <p>© 2026 Oltacı Balıkçılık</p>
                </div>
            </div>
        </>
    );
}
