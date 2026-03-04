import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';
import { Button } from '@/components/ui/Button';
import { ArrowRight } from 'lucide-react';
import { getCategories } from '@/lib/api';

export default async function Home() {
  const categories = await getCategories();

  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <div className={`container ${styles.heroContainer}`}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>Amatör Balıkçıların <br /><span className={styles.highlight}>Profesyonel Noktası</span></h1>
            <p className={styles.heroSubtitle}>
              Oltacı Balık Av Malzemeleri güvencesiyle en iyi markaların olta kamışları, makineleri ve sahte yemleri bir arada.
            </p>
            <div className={styles.heroActions}>
              <Button size="lg" rightIcon={<ArrowRight size={20} />}>Alışverişe Başla</Button>
              <Button size="lg" variant="secondary">Kategorileri İncele</Button>
            </div>
          </div>
          <div className={styles.heroImageWrapper}>
            <div className={styles.blob}></div>
            <div className={styles.heroImageCard}>
              <div className={styles.mockup}>Yeni Sezon Yemler</div>
            </div>
          </div>
        </div>
      </section>

      <section className={`container ${styles.categoriesSection}`}>
        <h2 className="title">Kategoriler</h2>
        <div className={styles.categoriesGrid}>
          {categories.map((cat) => (
            <Link href={`/kategori/${cat.slug}`} key={cat.id} className={styles.categoryCard}>
              <div className={styles.categoryContent}>
                <h3>{cat.name}</h3>
                <p>{cat.description}</p>
                <span className={styles.categoryLink}>
                  İncele <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
