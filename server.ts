import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import type { Request, Response } from 'express';
import { DEFAULT_SITE_BUNDLE, DEFAULT_SMS_LEADS } from './src/data/defaultSiteData.ts';
import type { PostItem, SiteBundle, SmsLead } from './src/types.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, 'data');
const STORE_PATH = path.resolve(DATA_DIR, 'site-store.json');

interface StoreSchema {
  bundle: SiteBundle;
  leads: SmsLead[];
}

function readStore(): StoreSchema {
  try {
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, 'utf-8');
      const parsed = JSON.parse(raw) as Partial<StoreSchema>;
      if (parsed.bundle && Array.isArray(parsed.leads)) {
        return {
          bundle: parsed.bundle,
          leads: parsed.leads,
        };
      }
    }
  } catch (err) {
    console.error('Failed to read store, falling back to defaults:', err);
  }
  return {
    bundle: structuredClone(DEFAULT_SITE_BUNDLE),
    leads: structuredClone(DEFAULT_SMS_LEADS),
  };
}

function writeStore(store: StoreSchema): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to persist store:', err);
  }
}

function normalizeKoreanPhone(input: string): string | null {
  const digits = input.replace(/\D/g, '');
  if (!/^01[016789]\d{7,8}$/.test(digits)) {
    return null;
  }
  if (digits.length === 10) {
    return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
}

function maskPhone(formatted: string): string {
  const parts = formatted.split('-');
  if (parts.length === 3) {
    return `${parts[0]}-${parts[1]}-****`;
  }
  return formatted;
}

function formatNowKst(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${y}-${m}-${d} ${hh}:${mm}`;
}

async function createApp() {
  const app = express();
  app.use(express.json({ limit: '5mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.get('/api/site', (_req: Request, res: Response) => {
    const store = readStore();
    res.json({
      bundle: store.bundle,
      leadsCount: store.leads.length,
    });
  });

  app.put('/api/site', (req: Request, res: Response) => {
    const body = req.body as Partial<SiteBundle>;
    if (!body || !body.theme || !body.content || !body.seo || !Array.isArray(body.posts)) {
      res.status(400).json({ error: '유효하지 않은 사이트 설정 데이터입니다.' });
      return;
    }
    const store = readStore();
    store.bundle = {
      theme: body.theme,
      content: body.content,
      seo: body.seo,
      posts: body.posts,
    };
    writeStore(store);
    res.json({ bundle: store.bundle });
  });

  app.post('/api/site/reset', (_req: Request, res: Response) => {
    const store = readStore();
    store.bundle = structuredClone(DEFAULT_SITE_BUNDLE);
    writeStore(store);
    res.json({ bundle: store.bundle });
  });

  app.get('/api/posts', (_req: Request, res: Response) => {
    const store = readStore();
    res.json({ posts: store.bundle.posts });
  });

  app.post('/api/posts', (req: Request, res: Response) => {
    const payload = req.body as Partial<PostItem>;
    if (!payload.title?.trim() || !payload.content?.trim()) {
      res.status(400).json({ error: '게시글 제목과 본문을 입력해 주세요.' });
      return;
    }
    const store = readStore();
    const newPost: PostItem = {
      id: `post-${Date.now()}`,
      title: payload.title.trim(),
      category: payload.category ?? '분양공고',
      summary: (payload.summary ?? payload.content.slice(0, 110)).trim(),
      content: payload.content.trim(),
      imageUrl:
        payload.imageUrl?.trim() || '/src/assets/images/news_modelhouse_1796530028413.jpg',
      author: payload.author?.trim() || '분양홍보팀',
      publishedAt: payload.publishedAt || new Date().toISOString().slice(0, 10),
      views: 1,
      pinned: Boolean(payload.pinned),
    };
    store.bundle.posts = [newPost, ...store.bundle.posts];
    writeStore(store);
    res.status(201).json({ post: newPost, posts: store.bundle.posts });
  });

  app.put('/api/posts/:id', (req: Request, res: Response) => {
    const { id } = req.params;
    const payload = req.body as Partial<PostItem>;
    const store = readStore();
    const index = store.bundle.posts.findIndex((p) => p.id === id);
    if (index === -1) {
      res.status(404).json({ error: '게시글을 찾을 수 없습니다.' });
      return;
    }
    const existing = store.bundle.posts[index];
    const updated: PostItem = {
      ...existing,
      ...payload,
      id: existing.id,
    };
    store.bundle.posts[index] = updated;
    writeStore(store);
    res.json({ post: updated, posts: store.bundle.posts });
  });

  app.delete('/api/posts/:id', (req: Request, res: Response) => {
    const { id } = req.params;
    const store = readStore();
    const filtered = store.bundle.posts.filter((p) => p.id !== id);
    if (filtered.length === store.bundle.posts.length) {
      res.status(404).json({ error: '삭제할 게시글을 찾을 수 없습니다.' });
      return;
    }
    store.bundle.posts = filtered;
    writeStore(store);
    res.json({ posts: store.bundle.posts });
  });

  app.get('/api/leads', (_req: Request, res: Response) => {
    const store = readStore();
    res.json({ leads: store.leads });
  });

  app.post('/api/sms-register', async (req: Request, res: Response) => {
    const { name, phone, preferredType, consentSms } = req.body as {
      name?: string;
      phone?: string;
      preferredType?: string;
      consentSms?: boolean;
    };

    if (!consentSms) {
      res.status(400).json({ error: '개인정보 수집 및 문자 수신 동의가 필요합니다.' });
      return;
    }

    const normalized = normalizeKoreanPhone(phone ?? '');
    if (!normalized) {
      res
        .status(400)
        .json({ error: '올바른 휴대전화 번호(010-0000-0000)를 입력해 주세요.' });
      return;
    }

    const store = readStore();
    const customerName = (name ?? '').trim() || '관심고객';
    const unitChoice = (preferredType ?? '').trim() || '84㎡ A';
    const mainPhone = store.bundle.content.phoneMain || '1800-6679';
    const brand = store.bundle.content.brandName || '춘천동문디이스트';

    const smsBody = `[${brand}] ${customerName}님, 관심고객 등록이 정상 접수되었습니다. 신청 타입(${unitChoice}) 분양가·청약 일정 및 견본주택 위치 안내를 문자로 우선 발송해 드립니다. 대표번호 ${mainPhone}`;

    let gatewayMode: 'webhook' | 'instant-preview' = 'instant-preview';
    const webhookUrl = process.env.SMS_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            to: normalized,
            name: customerName,
            preferredType: unitChoice,
            message: smsBody,
          }),
        });
        gatewayMode = 'webhook';
      } catch (err) {
        console.error('Optional SMS webhook failed:', err);
      }
    }

    const newLead: SmsLead = {
      id: `lead-${Date.now()}`,
      name: customerName,
      phone: maskPhone(normalized),
      preferredType: unitChoice,
      consentSms: true,
      createdAt: formatNowKst(),
      smsStatus: '발송완료',
      smsPreviewText: smsBody,
    };

    store.leads = [newLead, ...store.leads];
    writeStore(store);

    res.status(201).json({
      lead: newLead,
      normalizedPhone: normalized,
      smsText: smsBody,
      gatewayMode,
      totalLeads: store.leads.length,
    });
  });

  app.post('/api/leads/broadcast', (req: Request, res: Response) => {
    const { message } = req.body as { message?: string };
    if (!message?.trim()) {
      res.status(400).json({ error: '발송할 안내 문자 내용을 입력해 주세요.' });
      return;
    }
    const store = readStore();
    res.json({
      sentCount: store.leads.length,
      message: message.trim(),
      sentAt: formatNowKst(),
    });
  });

  const distDir = path.resolve(__dirname, 'dist');
  const distIndex = path.resolve(distDir, 'index.html');
  const useViteDev =
    process.env.VITE_DEV_SERVER === 'true' || !fs.existsSync(distIndex);

  if (useViteDev) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distDir));
    app.get('*', (req: Request, res: Response) => {
      if (/\.(js|css|map|png|jpg|jpeg|webp|svg|ico|woff2?)$/i.test(req.path)) {
        res.status(404).end();
        return;
      }
      res.sendFile(distIndex);
    });
  }

  const portArgIdx = process.argv.indexOf('--port');
  const cliPort =
    portArgIdx !== -1 && process.argv[portArgIdx + 1]
      ? Number(process.argv[portArgIdx + 1])
      : NaN;
  const envPort = Number(process.env.PORT);
  const nginxPort = Number(process.env.NGINX_PORT);
  const defaultPort = Number(process.env.DEFAULT_APP_PORT) || 3000;
  const PORT = Number.isFinite(cliPort)
    ? cliPort
    : envPort && nginxPort && envPort === nginxPort
      ? defaultPort
      : envPort || 3000;

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

createApp();
