import dotenv from 'dotenv';
import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '1mb' }));

const geminiApiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({
  apiKey: geminiApiKey,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const ANALYSIS_SCHEMA = {
  type: 'object',
  properties: {
    verdictCode: {
      type: 'string',
      enum: ['likely_reliable', 'needs_verification', 'high_risk_misleading'],
    },
    verdictLabel: {
      type: 'string',
      description: 'Nhãn ngắn gọn bằng tiếng Việt (ví dụ: Cần kiểm chứng thêm, Có dấu hiệu thiếu căn cứ, Độ tin cậy ban đầu tương đối cao)',
    },
    verdictExplanation: {
      type: 'string',
      description: 'Giải thích minh bạch lý do đưa ra nhận định, tuyệt đối không tự kết luận là tin giả khi chưa đủ bằng chứng xác thực',
    },
    summary: {
      type: 'string',
      description: 'Tóm tắt ngắn gọn nội dung bài viết và trọng tâm lập luận',
    },
    confidenceNote: {
      type: 'string',
      description: 'Lưu ý giới hạn của bản phân tích tự động và vì sao học sinh vẫn cần tự đối chiếu nguồn gốc',
    },
    sourceAnalysis: {
      type: 'object',
      properties: {
        status: { type: 'string', enum: ['clear', 'partial', 'missing'] },
        assessment: { type: 'string' },
        tips: { type: 'array', items: { type: 'string' } },
      },
      required: ['status', 'assessment', 'tips'],
    },
    authorAndTime: {
      type: 'object',
      properties: {
        status: { type: 'string', enum: ['clear', 'partial', 'missing'] },
        assessment: { type: 'string' },
        tips: { type: 'array', items: { type: 'string' } },
      },
      required: ['status', 'assessment', 'tips'],
    },
    evidenceReview: {
      type: 'object',
      properties: {
        strength: { type: 'string', enum: ['strong', 'moderate', 'weak', 'none'] },
        assessment: { type: 'string' },
        citedClaims: { type: 'array', items: { type: 'string' } },
      },
      required: ['strength', 'assessment', 'citedClaims'],
    },
    misleadingSigns: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          sign: { type: 'string' },
          severity: { type: 'string', enum: ['high', 'medium', 'low'] },
          excerpt: { type: 'string' },
          explanation: { type: 'string' },
        },
        required: ['sign', 'severity', 'excerpt', 'explanation'],
      },
    },
    claimsToVerify: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          claim: { type: 'string' },
          howToVerify: { type: 'string' },
          suggestedSource: { type: 'string' },
        },
        required: ['claim', 'howToVerify', 'suggestedSource'],
      },
    },
    recommendedActions: {
      type: 'array',
      items: { type: 'string' },
    },
    criticalQuestions: {
      type: 'array',
      items: { type: 'string' },
    },
  },
  required: [
    'verdictCode',
    'verdictLabel',
    'verdictExplanation',
    'summary',
    'confidenceNote',
    'sourceAnalysis',
    'authorAndTime',
    'evidenceReview',
    'misleadingSigns',
    'claimsToVerify',
    'recommendedActions',
    'criticalQuestions',
  ],
};

const SYSTEM_INSTRUCTION = `Bạn là trợ lý phân tích tư duy phản biện cho học sinh THPT Việt Nam trên nền tảng ThinkSmart.

Nhiệm vụ của bạn khi nhận một đoạn tin, bài đăng mạng xã hội hoặc nội dung báo chí:
1. Phân tích nguồn thông tin (có rõ ràng, uy tín hay khuyết nguồn/ẩn danh?).
2. Phân tích tác giả và thời gian đăng (có thông tin xác định người viết, ngày đăng, khả năng tin cũ đăng lại không?).
3. Phân tích bằng chứng được cung cấp (số liệu, trích dẫn, văn bản chính thức, liên kết gốc hay chỉ là lời đồn/cảm tính?).
4. Nhận diện dấu hiệu giật gân, gây hiểu lầm, thao túng cảm xúc, khẩn cấp giả tạo, tiêu đề câu view, ngụy biện logic (trích dẫn nguyên văn nếu có).
5. Liệt kê rõ những thông tin/luận điểm cần kiểm chứng thêm và hướng dẫn cách kiểm chứng bằng các nguồn chính thống tại Việt Nam (như Cổng thông tin điện tử Chính phủ, Bộ GD&ĐT, Bộ Y tế, cơ quan báo chí chính thống, kiểm tra ảnh ngược...).

Nguyên tắc BẮT BUỘC:
- Trả lời hoàn toàn bằng tiếng Việt tự nhiên, khách quan, dễ hiểu với học sinh lớp 10–12.
- KHÔNG TỰ KẾT LUẬN một thông tin là "tin giả" hoặc "sai sự thật" nếu không có đủ bằng chứng xác thực; trong trường hợp thiếu dữ liệu hãy chọn "needs_verification" và giải thích rõ cần kiểm tra gì.
- Ngay cả khi phát hiện nhiều dấu hiệu đáng ngờ ("high_risk_misleading"), hãy diễn đạt thận trọng ("có nhiều dấu hiệu rủi ro/thiếu căn cứ") thay vì khẳng định tuyệt đối không có căn cứ.
- Giải thích rõ ràng từng nhận định, giúp học sinh rèn luyện cách suy nghĩ chứ không chỉ đọc kết luận.`;

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'thinksmart-api' });
});

app.post('/api/analyze', async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: 'Chưa cấu hình GEMINI_API_KEY trên máy chủ. Vui lòng thiết lập khóa API trong bảng Settings > Secrets.',
      });
      return;
    }

    const body = req.body ?? {};
    const content = typeof body.content === 'string' ? body.content.trim() : '';
    const sourceUrl = typeof body.sourceUrl === 'string' ? body.sourceUrl.trim().slice(0, 300) : '';
    const authorInfo = typeof body.authorInfo === 'string' ? body.authorInfo.trim().slice(0, 200) : '';
    const publishedDate = typeof body.publishedDate === 'string' ? body.publishedDate.trim().slice(0, 80) : '';
    const mode = body.mode === 'deep' ? 'deep' : 'quick';

    if (content.length < 20) {
      res.status(400).json({
        error: 'Nội dung cần phân tích quá ngắn (tối thiểu 20 ký tự). Hãy dán đoạn tin hoặc bài đăng đầy đủ hơn.',
      });
      return;
    }

    if (content.length > 6000) {
      res.status(400).json({
        error: 'Nội dung vượt quá giới hạn 6.000 ký tự. Vui lòng rút gọn đoạn văn chính cần phân tích.',
      });
      return;
    }

    const promptText = [
      `Mức độ phân tích yêu cầu: ${mode === 'deep' ? 'Chuyên sâu (giải thích kỹ từng luận điểm, trích dẫn đầy đủ dấu hiệu và câu hỏi phản biện)' : 'Tiêu chuẩn (súc tích, rõ ràng, đúng trọng tâm)'}.`,
      sourceUrl ? `Nguồn / đường dẫn do học sinh cung cấp: ${sourceUrl}` : 'Nguồn / đường dẫn: Không được cung cấp.',
      authorInfo ? `Tác giả / tài khoản đăng: ${authorInfo}` : 'Tác giả / tài khoản đăng: Không được cung cấp.',
      publishedDate ? `Thời gian đăng: ${publishedDate}` : 'Thời gian đăng: Không được cung cấp.',
      '',
      '--- NỘI DUNG CẦN PHÂN TÍCH ---',
      content,
      '--- HẾT NỘI DUNG ---',
    ].join('\n');

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: promptText,
      system_instruction: SYSTEM_INSTRUCTION,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: ANALYSIS_SCHEMA,
      },
      generation_config: {
        thinking_level: mode === 'deep' ? 'medium' : 'low',
      },
    });

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      res.status(502).json({
        error: 'Hệ thống chưa trả về nội dung phân tích hợp lệ. Vui lòng thử lại sau giây lát.',
      });
      return;
    }

    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      res.status(502).json({
        error: 'Phản hồi phân tích không đúng định dạng cấu trúc. Vui lòng gửi lại yêu cầu.',
      });
      return;
    }

    res.json({
      analysis: parsed,
      analyzedAt: new Date().toISOString(),
      mode,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error('Analysis error:', message);

    if (message.includes('429') || message.includes('RESOURCE_EXHAUSTED')) {
      res.status(429).json({
        error: 'Hệ thống phân tích tạm thời vượt quá hạn mức truy cập. Vui lòng chờ một lát rồi thử lại.',
      });
      return;
    }

    if (message.includes('403') || message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED')) {
      res.status(502).json({
        error: 'Khóa kết nối dịch vụ chưa hợp lệ hoặc thiếu quyền truy cập. Vui lòng kiểm tra trong mục Settings > Secrets.',
      });
      return;
    }

    res.status(502).json({
      error: 'Không thể kết nối máy chủ phân tích lúc này. Vui lòng thử lại sau.',
    });
  }
});

async function startServer() {
  const port = Number(process.env.PORT) || 3000;
  const distPath = path.resolve(__dirname, 'dist');
  const isProd = process.env.NODE_ENV === 'production' && fs.existsSync(distPath);

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`ThinkSmart server running on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start ThinkSmart server:', err);
  process.exit(1);
});
