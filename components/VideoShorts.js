import { videosFor, videosForArticle } from '@/data/videos';
import { CONTACT } from '@/data/contact';
import { SITE_URL } from '@/data/site';
import ShortsGrid from './ShortsGrid';

/* กล่องคลิปสั้น YouTube ของร้าน + ข้อมูล VideoObject ให้ Google
   แต่ละคลิปโชว์รูปปก เลื่อนมาถึงแล้วเล่นเองทีละคลิป (components/ShortsGrid.js)
   ตัวเล่นโหลดตอนเลื่อนมาถึงเท่านั้น (หน้าเว็บไม่ช้าลง)
   page: "home" หรือ slug หน้าบริการ ตามที่ระบุใน data/videos.js
   article: slug บทความ (ช่อง articles ใน data/videos.js) ใช้แทน page */
export default function VideoShorts({ page, article, title = 'คลิปจากหน้าร้าน', pageUrl, limit = 4 }) {
  const videos = (article ? videosForArticle(article) : videosFor(page)).slice(0, limit);
  const key = article ? `blog-${article}` : page;
  if (videos.length === 0) return null;

  const ld = {
    '@context': 'https://schema.org',
    '@graph': videos.map((v) => ({
      '@type': 'VideoObject',
      name: v.title,
      description: v.description,
      thumbnailUrl: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,
      uploadDate: v.uploadDate,
      duration: `PT${v.seconds}S`,
      embedUrl: `https://www.youtube.com/embed/${v.id}`,
      url: `${SITE_URL}/khlip/${v.slug}`,
      publisher: { '@id': `${SITE_URL}/#business` },
      ...(pageUrl ? { isPartOf: { '@type': 'WebPage', '@id': `${SITE_URL}${pageUrl}` } } : {}),
    })),
  };

  return (
    <section className="video-shorts" aria-labelledby={`shorts-${key}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="video-shorts-head">
        <h2 id={`shorts-${key}`}>{title}</h2>
        <a href={CONTACT.youtubeUrl} target="_blank" rel="noopener noreferrer" className="video-shorts-follow">
          ดูคลิปทั้งหมดบน YouTube →
        </a>
      </div>
      <ShortsGrid videos={videos.map(({ id, slug, title, headline, seconds }) => ({ id, slug, title, headline, seconds }))} />
    </section>
  );
}
