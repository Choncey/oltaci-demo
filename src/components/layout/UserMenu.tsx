'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { User, LogIn, LogOut, Shield } from 'lucide-react';
import { Button } from '../ui/Button';
import Link from 'next/link';
import styles from './Navbar.module.css';

export default function UserMenu() {
    const [profile, setProfile] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let mounted = true;

        const getSessionAndProfile = async () => {
            try {
                const { data: { session } } = await supabase.auth.getSession();

                if (mounted && session?.user) {
                    const { data: profileData, error } = await supabase
                        .from('user_profiles')
                        .select('*')
                        .eq('id', session.user.id)
                        .single();

                    if (mounted) {
                        if (error) {
                            console.error('Profile fetch error:', error);
                            // Profil bulunamadıysa ama oturum varsa, temel bilgileri set et
                            setProfile({ id: session.user.id, role: 'customer' });
                        } else {
                            setProfile(profileData);
                        }
                    }
                }
            } catch (err) {
                console.error('UserMenu sync error:', err);
            } finally {
                if (mounted) setLoading(false);
            }
        };

        getSessionAndProfile();

        const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
            if (!mounted) return;

            if (session?.user) {
                const { data: profileData } = await supabase
                    .from('user_profiles')
                    .select('*')
                    .eq('id', session.user.id)
                    .single();
                if (mounted) setProfile(profileData || { id: session.user.id, role: 'customer' });
            } else {
                if (mounted) setProfile(null);
            }
            if (mounted) setLoading(false);
        });

        return () => {
            mounted = false;
            subscription.unsubscribe();
        };
    }, []);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        window.location.href = '/';
    };

    if (loading) return (
        <Button variant="ghost" size="sm" className={styles.iconBtn} style={{ opacity: 0.5 }}>
            <User size={20} />
        </Button>
    );

    if (!profile) {
        return (
            <Link href="/auth">
                <Button variant="ghost" size="sm" className={styles.iconBtn} style={{ gap: '0.5rem' }}>
                    <LogIn size={20} />
                    <span className={styles.desktopNavText}>Giriş</span>
                </Button>
            </Link>
        );
    }

    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {profile.role === 'admin' && (
                <Link href="/admin">
                    <Button variant="ghost" size="sm" className={styles.iconBtn} title="Admin Paneli">
                        <Shield size={20} />
                    </Button>
                </Link>
            )}
            <div className={styles.userInfo} style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <Link href="/hesabim/siparisler">
                    <Button variant="ghost" size="sm" className={styles.iconBtn} title="Siparişlerim">
                        <User size={20} />
                    </Button>
                </Link>
                <button
                    onClick={handleLogout}
                    style={{
                        marginLeft: '0.5rem',
                        fontSize: '0.75rem',
                        color: 'var(--danger)',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer'
                    }}
                >
                    Çıkış
                </button>
            </div>
        </div>
    );
}
