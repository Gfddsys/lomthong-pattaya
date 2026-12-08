import { createHash, timingSafeEqual } from 'crypto';
import Link from 'next/link';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { bangkokDay, getClicks, getClicksBetween, STORE_READY } from '@/lib/clickStore';
import { FIRST_FULL_DAY, WINDOWS, addDays, changeOf, compareByPage, isDay, windowsOf } from '@/lib/clickCompare';
import { CHANGE_LOG } from '@/data/changeLog';
import { BRANCHES } from '@/data/branches';

/* ============================================
   หลังบ้าน: ลูกค้ากดปุ่มโทร / LINE / ขอเส้นทาง กี่ครั้ง จากปุ่มไหน หน้าไหน มาจากไหน
   ============================================
   เปิดที่ /admin/clicks แล้วกรอกรหัส (STATS_KEY ใน Vercel → Environment Variables) ครั้งเดียว เครื่องนั้นจำไว้ 180 วัน
   ไม่ใส่รหัสในลิงก์ → รหัสไม่ค้างในประวัติเบราว์เซอร์และ log ของ Vercel · คุกกี้นี้มีแค่เครื่องของร้าน ลูกค้าบนเว็บไม่โดน
   ข้อมูลจาก components/ClickTracker.js → app/api/track → lib/clickStore.js
   ไม่ให้ Google เก็บหน้านี้ (noindex + robots.txt)
   9 ธ.ค. 2569 (คำสั่งงาน SEO รอบ 2 ข้อ 9): ตาราง "มาจากไหน" (กดชื่อเพื่อดูเฉพาะแหล่งนั้น)
   + "เทียบก่อน/หลังวันที่แก้" (lib/clickCompare.js · ปุ่มลัดรอบที่แก้อยู่ใน data/changeLog.js) */

export const metadata = { title: 'ยอดคลิกปุ่มติดต่อ', robots: { index: false, follow: false } };

const TYPE_NAME = { call: 'โทร', line: 'LINE', map: 'ขอเส้นทาง' };
const TYPES = Object.keys(TYPE_NAME);
const RANGES = [7, 30, 90];

// แหล่งที่มา (ค่าที่เก็บดู components/ClickTracker.js) → ชื่อที่อ่านง่าย
const OLD = '_old'; // ยอดก่อนเริ่มเก็บแหล่งที่มา (field มี 4 ช่อง)
const NONE = '_none'; // เก็บแล้วแต่ไม่ทราบ เช่นเปิดแท็บใหม่จากหน้าในเว็บเอง
const SRC_NAME = {
  [OLD]: 'ก่อนเริ่มเก็บแหล่งที่มา',
  [NONE]: 'ไม่ทราบ',
  direct: 'เข้าตรง (พิมพ์เอง บุ๊กมาร์ก หรือแอปที่ไม่บอกที่มา)',
  google: 'Google (ค้นหา แผนที่ แอป Google)',
  'google-ads': 'โฆษณา Google',
  gemini: 'Gemini',
  chatgpt: 'ChatGPT',
  perplexity: 'Perplexity',
  copilot: 'Copilot',
  bing: 'Bing',
  facebook: 'Facebook',
  instagram: 'Instagram',
  line: 'LINE',
  youtube: 'YouTube',
  tiktok: 'TikTok',
  ...Object.fromEntries(BRANCHES.map((b) => [`gbp-${b.slug}`, `ลิงก์เว็บในหมุด Google ${b.shortName}`])),
};
const srcKey = (r) => (r.src === undefined ? OLD : r.src === '' ? NONE : r.src);
const srcName = (k) => SRC_NAME[k] ?? k;

const TH_MONTH = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
const thaiDay = (day) => `${Number(day.slice(8, 10))} ${TH_MONTH[Number(day.slice(5, 7)) - 1]}`;
const span = (w) => (w.from === w.to ? thaiDay(w.from) : `${thaiDay(w.from)}–${thaiDay(w.to)}`);
const one = (v) => (Array.isArray(v) ? v[0] : v); // ?x=1&x=2 → ใช้ค่าแรก

const COOKIE = 'stats_auth';
// คุกกี้เก็บค่าแฮชของรหัส ไม่เก็บรหัสตรงๆ · เทียบแบบเวลาคงที่ (เดารหัสจากเวลาตอบไม่ได้)
const token = (key) => createHash('sha256').update(`clicks-admin:${key}`).digest('hex');
const same = (a, b) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));
const COOKIE_OPTS = { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/admin' };

async function login(formData) {
  'use server';
  const key = process.env.STATS_KEY;
  if (key && same(token(String(formData.get('key') ?? '')), token(key))) {
    (await cookies()).set(COOKIE, token(key), { ...COOKIE_OPTS, maxAge: 180 * 86400 });
    redirect('/admin/clicks');
  }
  await new Promise((r) => setTimeout(r, 1000)); // เดารหัสรัวๆ ได้ช้าลง
  redirect('/admin/clicks?wrong=1');
}

async function logout() {
  'use server';
  (await cookies()).set(COOKIE, '', { ...COOKIE_OPTS, maxAge: 0 });
  redirect('/admin/clicks');
}

const box = { padding: '0.7rem 1rem', borderRadius: 8 };
const field = { font: 'inherit', fontSize: '1.05rem', padding: '0.7rem 0.9rem', border: '1px solid #cdbf9f', borderRadius: 10 };
const button = { font: 'inherit', fontWeight: 700, padding: '0.75rem 1rem', border: 0, borderRadius: 10, background: '#2b2418', color: '#fff', cursor: 'pointer' };
const note = { color: '#6b604c', fontSize: '0.9rem', margin: '0.3rem 0' };
const small = { color: '#6b604c', fontSize: '0.8rem', fontWeight: 400 };
const label = { display: 'grid', gap: '0.25rem', fontWeight: 700, fontSize: '0.95rem' };
const chip = (active) => ({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 40,
  padding: '0.35rem 0.8rem',
  borderRadius: 999,
  border: '1px solid #cdbf9f',
  background: active ? '#2b2418' : '#fff',
  color: active ? '#fff' : '#2b2418',
  fontSize: '0.9rem',
  textDecoration: 'none',
});

function Login({ wrong, noKey }) {
  return (
    <main style={{ maxWidth: 420, margin: '0 auto', padding: '8rem 1rem 4rem', color: '#2b2418' }}>
      <h1 style={{ marginBottom: '0.3rem' }}>ยอดคลิกปุ่มติดต่อ</h1>
      <p style={{ color: '#6b604c', marginTop: 0 }}>หน้านี้สำหรับร้านเท่านั้น</p>
      {noKey ? (
        <p style={{ ...box, background: '#fff4d6' }}>ยังไม่ได้ตั้งรหัส STATS_KEY ใน Vercel → Settings → Environment Variables</p>
      ) : (
        <form action={login} style={{ display: 'grid', gap: '0.7rem', marginTop: '1.5rem' }}>
          <label htmlFor="key" style={{ fontWeight: 700 }}>รหัสผ่าน</label>
          <input id="key" name="key" type="password" required autoComplete="current-password" style={field} />
          {wrong && <p role="alert" style={{ ...box, background: '#fde2e2', margin: 0 }}>รหัสไม่ถูก ลองใหม่อีกครั้ง</p>}
          <button type="submit" style={button}>เข้าดูยอด</button>
          <p style={{ color: '#6b604c', fontSize: '0.9rem', margin: 0 }}>กรอกครั้งเดียว เครื่องนี้จะจำไว้ 180 วัน</p>
        </form>
      )}
    </main>
  );
}

const cell = { padding: '0.45rem 0.6rem', borderBottom: '1px solid #e7e2d6', textAlign: 'left', verticalAlign: 'top' };
const num = { ...cell, textAlign: 'right', fontVariantNumeric: 'tabular-nums' };

function sum(rows, keyFn) {
  const m = new Map();
  for (const r of rows) {
    const k = keyFn(r);
    const v = m.get(k) ?? { call: 0, line: 0, map: 0, total: 0, sample: r };
    v[r.type] = (v[r.type] ?? 0) + r.count;
    v.total += r.count;
    m.set(k, v);
  }
  return [...m.entries()].sort((a, b) => b[1].total - a[1].total);
}

// textCols = จำนวนคอลัมน์ข้อความทางซ้าย (หัวตารางชิดซ้าย) ที่เหลือเป็นตัวเลขชิดขวา
function Table({ head, rows, textCols = head.length - TYPES.length - 1 }) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ borderCollapse: 'collapse', width: '100%', fontSize: '0.95rem' }}>
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={h} style={{ ...(i < textCols ? cell : num), background: '#f6efdc' }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{rows}</tbody>
      </table>
    </div>
  );
}

// ผลเทียบก่อน/หลังวันที่แก้ (ตัวเลขใหญ่ = เฉลี่ยต่อวัน · ตัวเลขเล็ก = รวมทั้งช่วง)
function Compare({ cmp, entry, at }) {
  const { before, after, list, summary } = cmp;
  const avg = (v) => (v == null ? '–' : v.toFixed(1));
  const pct = (c) => (c == null ? '–' : c === Infinity ? 'ใหม่' : `${c > 0 ? '+' : ''}${Math.round(c * 100)}%`);
  const tone = (c) => (c == null || c === 0 ? undefined : c > 0 ? '#116329' : '#9a3412');
  const total = { ...small, whiteSpace: 'nowrap' }; // "รวม 119" ไม่ให้ตกบรรทัดบนจอมือถือ
  const row = (key, name, v, strong) => {
    const c = changeOf(v.beforeAvg, v.afterAvg);
    return (
      <tr key={key} style={strong ? { background: '#faf6ec' } : undefined}>
        <td style={{ ...cell, wordBreak: 'break-all', fontWeight: strong ? 700 : 400 }}>{name}</td>
        <td style={num}>
          {avg(v.beforeAvg)}
          <div style={total}>รวม {v.before}</div>
        </td>
        <td style={num}>
          {avg(v.afterAvg)}
          <div style={total}>รวม {v.after}</div>
        </td>
        <td style={{ ...num, color: tone(c), fontWeight: 700 }}>{pct(c)}</td>
      </tr>
    );
  };
  return (
    <>
      <p style={{ margin: '0.6rem 0 0.3rem' }}>
        <b>วันที่แก้ {thaiDay(at)}</b>
        {entry ? ` · ${entry.title}` : ''}
      </p>
      <p style={note}>
        ก่อน: {before.days ? `${span(before)} (${before.days} วัน)` : 'ไม่มีข้อมูล'}
        {before.cut ? ' · สั้นกว่าที่เลือก เพราะตัวนับเริ่มนับครบวัน 30 ต.ค. 2569' : ''}
        <br />
        หลัง:{' '}
        {after.days
          ? `${span(after)} (${after.days} วัน${after.full ? '' : ' · ยังไม่ครบ ตัวเลขยังเปลี่ยนได้'})`
          : 'ยังไม่มีวันที่จบครบหลังวันที่แก้ (ไม่นับวันนี้)'}
      </p>
      <Table
        head={['หน้า', 'ก่อน /วัน', 'หลัง /วัน', 'เปลี่ยน']}
        textCols={1}
        rows={[
          ...summary.map((s) => row(`sum-${s.name}`, s.name, s, true)),
          ...list.map((x) => row(x.page, `${x.edited ? '★ ' : ''}${x.page}`, x, false)),
        ]}
      />
      {list.length === 0 && <p style={note}>ไม่มีคนกดปุ่มติดต่อในช่วงนี้</p>}
      <p style={note}>
        {entry?.pages ? '★ = หน้าที่แก้ในรอบนี้ · ' : ''}ไม่นับวันที่แก้ (ขึ้นเว็บกลางวัน) · ยอดทั้งเว็บขึ้นลงเองได้ตามช่วงเวลา เช่นราคาทองหรือวันหยุด
        {entry?.pages ? ' จึงควรดูคู่กับแถวหน้าที่ไม่ได้แก้' : ''}
      </p>
    </>
  );
}

export default async function ClickStats({ searchParams }) {
  const sp = await searchParams;
  const key = process.env.STATS_KEY;
  const devOpen = !key && process.env.NODE_ENV !== 'production';
  const saved = (await cookies()).get(COOKIE)?.value ?? '';
  if (!devOpen && !(key && same(saved, token(key)))) return <Login wrong={one(sp.wrong) === '1'} noKey={!key} />;

  const days = RANGES.includes(Number(one(sp.days))) ? Number(one(sp.days)) : 30;
  const srcRaw = one(sp.src);
  const srcFilter = typeof srcRaw === 'string' && srcRaw.length <= 60 ? srcRaw : '';
  const today = bangkokDay();
  const atRaw = one(sp.at);
  const at = isDay(atRaw) && atRaw <= today ? atRaw : '';
  const win = WINDOWS.includes(Number(one(sp.win))) ? Number(one(sp.win)) : 14;
  const cmpType = TYPES.includes(one(sp.type)) ? one(sp.type) : 'all';

  let rows = [];
  let error = '';
  try {
    rows = await getClicks(days);
  } catch (e) {
    error = String(e.message || e);
  }

  // เทียบก่อน/หลังวันที่แก้: อ่านเฉพาะช่วงวันที่ต้องใช้
  const entry = CHANGE_LOG.find((e) => e.date === at);
  let cmp = null;
  if (at) {
    const w = windowsOf(at, win, today);
    try {
      const cmpRows =
        w.before.days || w.after.days
          ? await getClicksBetween(w.before.days ? w.before.from : w.after.from, w.after.days ? w.after.to : w.before.to)
          : [];
      cmp = compareByPage(cmpRows, { at, win, today, type: cmpType, pages: entry?.pages ?? null });
    } catch (e) {
      error ||= String(e.message || e);
    }
  }

  const shown = srcFilter ? rows.filter((r) => srcKey(r) === srcFilter) : rows;
  const totals = Object.fromEntries(TYPES.map((t) => [t, shown.filter((r) => r.type === t).reduce((a, r) => a + r.count, 0)]));
  const bySrc = sum(rows, srcKey);
  const byButton = sum(shown, (r) => `${r.type}|${r.place}|${r.label}`);
  const byPage = sum(shown, (r) => r.page);
  const byDay = sum(shown, (r) => r.day).sort((a, b) => (a[0] < b[0] ? 1 : -1));

  // ลิงก์ในหน้านี้จำตัวเลือกอื่นไว้ (ช่วงวัน แหล่งที่มา วันที่แก้)
  const state = { days, src: srcFilter, at, win: at ? win : '', type: at && cmpType !== 'all' ? cmpType : '' };
  const href = (patch = {}, hash = '') => {
    const u = new URLSearchParams();
    for (const [k, v] of Object.entries({ ...state, ...patch })) if (v !== '' && v != null) u.set(k, String(v));
    const s = u.toString();
    return `/admin/clicks${s ? `?${s}` : ''}${hash}`;
  };

  return (
    <main style={{ maxWidth: 1000, margin: '0 auto', padding: '7rem 1rem 4rem', color: '#2b2418' }}>
      <h1 style={{ marginBottom: '0.3rem' }}>ยอดคลิกปุ่มติดต่อ</h1>
      <p style={{ color: '#6b604c', marginTop: 0 }}>
        นับทุกครั้งที่ลูกค้ากดปุ่มโทร ปุ่ม LINE และปุ่มขอเส้นทางบนเว็บ · เวลาไทย ·{' '}
        {RANGES.map((d) => (
          <Link key={d} href={href({ days: d })} style={{ marginRight: '0.6rem', fontWeight: d === days ? 700 : 400 }}>
            {d} วัน
          </Link>
        ))}
      </p>
      <p style={{ marginTop: 0 }}>
        ไปที่: <a href="#source">มาจากไหน</a> · <a href="#before-after">เทียบก่อน/หลังวันที่แก้</a>
      </p>
      {!STORE_READY && (
        <p style={{ ...box, background: '#fff4d6' }}>
          ยังไม่ได้เชื่อมที่เก็บข้อมูล (Upstash Redis ใน Vercel → Storage) {process.env.NODE_ENV !== 'production' && '· ตอนนี้เป็นข้อมูลทดสอบในเครื่อง'}
        </p>
      )}
      {error && <p style={{ ...box, background: '#fde2e2' }}>ดึงข้อมูลไม่สำเร็จ: {error}</p>}
      {srcFilter && (
        <p style={{ ...box, background: '#eef4fb' }}>
          กำลังดูเฉพาะคนที่มาจาก <b>{srcName(srcFilter)}</b> · <Link href={href({ src: '' })}>ดูทุกแหล่ง</Link>
        </p>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.8rem', margin: '1.5rem 0' }}>
        {TYPES.map((t) => (
          <div key={t} style={{ border: '1px solid #e7e2d6', borderRadius: 12, padding: '1rem' }}>
            <div style={{ color: '#6b604c' }}>กด{TYPE_NAME[t]}</div>
            <div style={{ fontSize: '2rem', fontWeight: 800 }}>{totals[t].toLocaleString('th-TH')}</div>
            <div style={{ color: '#6b604c', fontSize: '0.85rem' }}>ครั้ง ใน {days} วัน</div>
          </div>
        ))}
      </div>

      <h2 id="source">มาจากไหน</h2>
      <p style={note}>ช่องทางที่พาลูกค้าเข้าเว็บครั้งแรกในแท็บนั้น · กดชื่อเพื่อดูทุกตารางเฉพาะแหล่งนั้น</p>
      <Table
        head={['มาจาก', ...TYPES.map((t) => TYPE_NAME[t]), 'รวม']}
        rows={bySrc.map(([k, v]) => (
          <tr key={k} style={k === srcFilter ? { background: '#fff8e6' } : undefined}>
            <td style={cell}>
              <Link href={href({ src: k === srcFilter ? '' : k })}>{srcName(k)}</Link>
              {SRC_NAME[k] && !k.startsWith('_') && <div style={small}>{k}</div>}
            </td>
            {TYPES.map((t) => (
              <td key={t} style={num}>{v[t]}</td>
            ))}
            <td style={num}>{v.total}</td>
          </tr>
        ))}
      />

      <h2>กดจากปุ่มไหน</h2>
      <Table
        head={['ชนิด', 'ส่วนของหน้า', 'ข้อความบนปุ่ม', 'ครั้ง']}
        rows={byButton.map(([k, v]) => (
          <tr key={k}>
            <td style={cell}>{TYPE_NAME[v.sample.type]}</td>
            <td style={cell}>{v.sample.place}</td>
            <td style={cell}>{v.sample.label || '-'}</td>
            <td style={num}>{v.total.toLocaleString('th-TH')}</td>
          </tr>
        ))}
      />

      <h2>หน้าไหนพาคนติดต่อมากที่สุด</h2>
      <Table
        head={['หน้า', ...TYPES.map((t) => TYPE_NAME[t]), 'รวม']}
        rows={byPage.map(([page, v]) => (
          <tr key={page}>
            <td style={cell}>{page}</td>
            {TYPES.map((t) => (
              <td key={t} style={num}>{v[t]}</td>
            ))}
            <td style={num}>{v.total}</td>
          </tr>
        ))}
      />

      <h2>รายวัน</h2>
      <Table
        head={['วันที่', ...TYPES.map((t) => TYPE_NAME[t]), 'รวม']}
        rows={byDay.map(([day, v]) => (
          <tr key={day}>
            <td style={cell}>{day}</td>
            {TYPES.map((t) => (
              <td key={t} style={num}>{v[t]}</td>
            ))}
            <td style={num}>{v.total}</td>
          </tr>
        ))}
      />

      <h2 id="before-after">เทียบก่อน/หลังวันที่แก้</h2>
      <p style={note}>เลือกวันที่ขึ้นเว็บ แล้วดูว่าแต่ละหน้ามีคนกดติดต่อมากขึ้นหรือน้อยลง · เทียบเป็นค่าเฉลี่ยต่อวัน · นับทุกแหล่งที่มา</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', margin: '0.7rem 0' }}>
        {CHANGE_LOG.map((e) => (
          <Link key={e.date} href={href({ at: e.date, win }, '#before-after')} style={chip(e.date === at)}>
            {thaiDay(e.date)} · {e.label}
          </Link>
        ))}
      </div>
      <form method="get" action="/admin/clicks#before-after" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem', alignItems: 'end', margin: '0.8rem 0' }}>
        <input type="hidden" name="days" value={days} />
        {srcFilter && <input type="hidden" name="src" value={srcFilter} />}
        <label style={label}>
          วันที่แก้
          <input type="date" name="at" defaultValue={at} min={addDays(FIRST_FULL_DAY, 1)} max={today} required style={field} />
        </label>
        <label style={label}>
          ช่วงละ
          <select name="win" defaultValue={String(win)} style={field}>
            {WINDOWS.map((n) => (
              <option key={n} value={n}>
                {n} วัน
              </option>
            ))}
          </select>
        </label>
        <label style={label}>
          ปุ่ม
          <select name="type" defaultValue={cmpType} style={field}>
            <option value="all">ทุกปุ่ม</option>
            {TYPES.map((t) => (
              <option key={t} value={t}>
                {TYPE_NAME[t]}
              </option>
            ))}
          </select>
        </label>
        <button type="submit" style={button}>
          เทียบ
        </button>
      </form>
      {cmp && <Compare cmp={cmp} entry={entry} at={at} />}

      <p style={{ color: '#6b604c', marginTop: '2rem', fontSize: '0.9rem' }}>
        LINE = จำนวนครั้งที่กดปุ่ม LINE บนเว็บ ไม่ใช่จำนวนคนที่แอดเพื่อนจริง (ยอดแอดจริงดูใน LINE OA Manager)
        · โทร = กดปุ่มโทรบนมือถือ (บนคอมอาจไม่ได้โทรจริง) · ยอดโทร/ขอเส้นทางจากหมุด Google ดูใน Google Business Profile
        · มาจากไหน = ช่องทางที่พาลูกค้าเข้าเว็บครั้งแรกในแท็บนั้น เริ่มเก็บ 9 ธ.ค. 2569 (ยอดก่อนหน้านั้นขึ้นว่า &quot;ก่อนเริ่มเก็บแหล่งที่มา&quot;)
        · ลิงก์เว็บในหมุด Google = คนที่กดปุ่มเว็บไซต์ในหมุดของสาขานั้น (ลิงก์มี UTM)
      </p>
      {key && (
        <form action={logout}>
          <button type="submit" style={{ ...button, background: '#efe7d2', color: '#2b2418' }}>ออกจากระบบ</button>
        </form>
      )}
    </main>
  );
}
