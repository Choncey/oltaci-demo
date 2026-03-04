'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import styles from './Auth.module.css';
import Link from 'next/link';
import { LogIn, UserPlus, Mail, Lock, User } from 'lucide-react';

export default function AuthPage() {
    const router = useRouter();
    const [isLogin, setIsLogin] = useState(true);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Form states
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            if (isLogin) {
                // Giriş Yap
                const { error: loginError } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                });
                if (loginError) throw loginError;
                router.push('/');
                router.refresh();
            } else {
                // Kayıt Ol
                const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
                    email,
                    password,
                    options: {
                        data: {
                            full_name: fullName,
                        }
                    }
                });
                if (signUpError) throw signUpError;

                // Kayıt sonrası otomatik profil oluşturma işlemi genelde SQL Trigger ile yapılır 
                // ama biz burada kontrol edip gerekirse manuel de yapabiliriz (opsiyonel)

                alert('Kayıt başarılı! Lütfen e-postanızı doğrulayın veya giriş yapın.');
                setIsLogin(true);
            }
        } catch (err: any) {
            setError(err.message || 'Bir hata oluştu.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className={styles.authContainer}>
            <div className={styles.authCard}>
                <div className={styles.header}>
                    <h1 className={styles.title}>
                        {isLogin ? 'Üye Girişi' : 'Yeni Üyelik'}
                    </h1>
                    <p className={styles.subtitle}>
                        {isLogin
                            ? 'Oltacı dünyasına tekrar hoş geldiniz.'
                            : 'Profesyonel ekipmanlar için aramıza katılın.'}
                    </p>
                </div>

                <form className={styles.form} onSubmit={handleAuth}>
                    {error && <div className={styles.error}>{error}</div>}

                    {!isLogin && (
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Ad Soyad</label>
                            <div style={{ position: 'relative' }}>
                                <User size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                                <input
                                    className={styles.input}
                                    style={{ paddingLeft: '2.75rem' }}
                                    type="text"
                                    placeholder="Ad Soyad"
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    required={!isLogin}
                                />
                            </div>
                        </div>
                    )}

                    <div className={styles.formGroup}>
                        <label className={styles.label}>E-posta</label>
                        <div style={{ position: 'relative' }}>
                            <Mail size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                            <input
                                className={styles.input}
                                style={{ paddingLeft: '2.75rem' }}
                                type="email"
                                placeholder="ornek@mail.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Şifre</label>
                        <div style={{ position: 'relative' }}>
                            <Lock size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                            <input
                                className={styles.input}
                                style={{ paddingLeft: '2.75rem' }}
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <Button
                        type="submit"
                        size="lg"
                        style={{ width: '100%', marginTop: '0.5rem' }}
                        isLoading={loading}
                        leftIcon={isLogin ? <LogIn size={20} /> : <UserPlus size={20} />}
                    >
                        {isLogin ? 'Giriş Yap' : 'Kayıt Ol'}
                    </Button>
                </form>

                <div className={styles.toggle}>
                    {isLogin ? 'Hesabınız yok mu?' : 'Zaten üye misiniz?'}
                    <button
                        className={styles.toggleButton}
                        onClick={() => setIsLogin(!isLogin)}
                    >
                        {isLogin ? 'Hemen Kayıt Ol' : 'Giriş Yap'}
                    </button>
                </div>

                <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                    <Link href="/" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                        Ana Sayfaya Dön
                    </Link>
                </div>
            </div>
        </main>
    );
}
