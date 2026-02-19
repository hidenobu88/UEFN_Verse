const http = require("http");
const fs = require("fs");
const path = require("path");
const url = require("url");
const nodemailer = require("nodemailer");

const ROOT = __dirname;
const CONFIG_PATH = path.join(ROOT, "smtp.config.json");
const DEFAULT_PORT = 5173;
const CONTACT_TO = "kaneki.toranobu@gmail.com";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".avif": "image/avif",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".mp4": "video/mp4",
};

const loadConfig = () => {
  if (!fs.existsSync(CONFIG_PATH)) return null;
  try {
    const raw = fs.readFileSync(CONFIG_PATH, "utf-8");
    return JSON.parse(raw);
  } catch (err) {
    return null;
  }
};

const sendJson = (res, status, payload) => {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
};

const collectBody = (req) =>
  new Promise((resolve, reject) => {
    let data = "";
    req.on("data", (chunk) => {
      data += chunk;
    });
    req.on("end", () => resolve(data));
    req.on("error", reject);
  });

const createTransporter = (config) => {
  return nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: {
      user: config.user,
      pass: config.pass,
    },
  });
};

const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url || "");
  const pathname = parsedUrl.pathname || "/";

  if (pathname === "/api/contact" && req.method === "POST") {
    const config = loadConfig();
    if (!config) {
      return sendJson(res, 500, {
        ok: false,
        error: "SMTP設定が見つかりません。smtp.config.json を作成してください。",
      });
    }

    try {
      const bodyText = await collectBody(req);
      const payload = JSON.parse(bodyText || "{}");
      const language = String(payload.language || "ja").toLowerCase();
      const phone = String(payload.phone || "").trim();
      const email = String(payload.email || "").trim();
      const message = String(payload.message || "").trim();

      if (!phone || !email || !message) {
        return sendJson(res, 400, {
          ok: false,
          error: "必須項目が不足しています。",
        });
      }

      const transporter = createTransporter(config);
      const subject = language === "en" ? "Contact Form Submission" : "お問い合わせフォーム送信";
      const text =
        (language === "en"
          ? "A new contact form submission has been received.\n\n"
          : "お問い合わせフォームから送信がありました。\n\n") +
        `Language: ${language}\n` +
        `Phone: ${phone}\n` +
        `Email: ${email}\n\n` +
        `Message:\n${message}\n`;

      const html = `
        <div style="font-family: 'Hiragino Kaku Gothic ProN', 'Noto Sans JP', Arial, sans-serif; line-height: 1.7;">
          <h2 style="margin: 0 0 12px;">${subject}</h2>
          <p><strong>Language:</strong> ${language}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Message:</strong><br>${message.replace(/\n/g, "<br>")}</p>
        </div>
      `;

      const info = await transporter.sendMail({
        from: config.from,
        to: CONTACT_TO,
        replyTo: email,
        subject,
        text,
        html,
      });

      return sendJson(res, 200, { ok: true, messageId: info.messageId });
    } catch (err) {
      return sendJson(res, 500, { ok: false, error: err.message || "送信に失敗しました。" });
    }
  }

  if (pathname === "/api/send-receipt" && req.method === "POST") {
    const config = loadConfig();
    if (!config) {
      return sendJson(res, 500, {
        ok: false,
        error: "SMTP設定が見つかりません。smtp.config.json を作成してください。",
      });
    }

    try {
      const bodyText = await collectBody(req);
      const payload = JSON.parse(bodyText || "{}");
      const to = payload.to || config.defaultTo;
      const link = payload.link || "";
      const title = payload.title || "有料ページ";
      const price = payload.price ? `¥${payload.price}` : "価格未設定";

      if (!to || !link) {
        return sendJson(res, 400, {
          ok: false,
          error: "送信先(to)またはリンク(link)が不足しています。",
        });
      }

      const transporter = createTransporter(config);
      const subject = config.subject || "ご購入ありがとうございます";
      const text = `${title}\n\nご購入ありがとうございます。\n価格: ${price}\n\n有料ページはこちらからご覧いただけます。\n${link}\n\n※このメールはテスト送信です。`;
      const html = `
        <div style="font-family: 'Hiragino Kaku Gothic ProN', 'Noto Sans JP', Arial, sans-serif; line-height: 1.7;">
          <h2 style="margin: 0 0 12px;">${title}</h2>
          <p>ご購入ありがとうございます。</p>
          <p>価格: <strong>${price}</strong></p>
          <p>有料ページはこちらからご覧いただけます。</p>
          <p><a href="${link}" style="color:#2563eb;">${link}</a></p>
          <p style="color:#6b7280;">※このメールはテスト送信です。</p>
        </div>
      `;

      const info = await transporter.sendMail({
        from: config.from,
        to,
        subject,
        text,
        html,
      });

      return sendJson(res, 200, { ok: true, messageId: info.messageId });
    } catch (err) {
      return sendJson(res, 500, { ok: false, error: err.message || "送信に失敗しました。" });
    }
  }

  let filePath = pathname === "/" ? "/index.html" : pathname;
  filePath = path.normalize(path.join(ROOT, filePath));
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("Not Found");
    }
    const ext = path.extname(filePath);
    const type = MIME[ext] || "application/octet-stream";
    res.writeHead(200, { "Content-Type": type });
    res.end(data);
  });
});

server.listen(DEFAULT_PORT, () => {
  console.log(`Server running at http://localhost:${DEFAULT_PORT}`);
});
