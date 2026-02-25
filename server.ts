import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { PrismaClient } from "@prisma/client";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const prisma = new PrismaClient();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Simple auth middleware
  const requireAdmin = (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    const token = authHeader.split(" ")[1];
    if (token !== (process.env.ADMIN_PASSWORD || "admin")) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    next();
  };

  // API routes
  app.post("/api/admin/login", (req, res) => {
    const { password } = req.body;
    if (password === (process.env.ADMIN_PASSWORD || "admin")) {
      res.json({ success: true, token: password });
    } else {
      res.status(401).json({ error: "Invalid password" });
    }
  });

  // Public routes
  app.get("/api/announcements", async (req, res) => {
    try {
      const announcements = await prisma.announcement.findMany({
        orderBy: { date: "desc" },
      });
      res.json(announcements);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch announcements" });
    }
  });

  app.get("/api/sermons", async (req, res) => {
    try {
      const sermons = await prisma.sermon.findMany({
        orderBy: { date: "desc" },
      });
      res.json(sermons);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch sermons" });
    }
  });

  // Admin routes
  app.get("/api/admin/contacts", requireAdmin, async (req, res) => {
    try {
      const contacts = await prisma.contactRequest.findMany({
        orderBy: { createdAt: "desc" },
      });
      res.json(contacts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch contacts" });
    }
  });

  app.post("/api/admin/announcements", requireAdmin, async (req, res) => {
    try {
      const { title, content } = req.body;
      const announcement = await prisma.announcement.create({
        data: { title, content, isPublished: true },
      });
      res.json(announcement);
    } catch (error) {
      res.status(500).json({ error: "Failed to create announcement" });
    }
  });

  app.delete("/api/admin/announcements/:id", requireAdmin, async (req, res) => {
    try {
      await prisma.announcement.delete({ where: { id: req.params.id } });
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete announcement" });
    }
  });

  app.post("/api/admin/sermons", requireAdmin, async (req, res) => {
    try {
      const { title, youtubeId, speaker } = req.body;
      const sermon = await prisma.sermon.create({
        data: { title, youtubeId, speaker },
      });
      res.json(sermon);
    } catch (error) {
      res.status(500).json({ error: "Failed to create sermon" });
    }
  });

  app.delete("/api/admin/sermons/:id", requireAdmin, async (req, res) => {
    try {
      await prisma.sermon.delete({ where: { id: req.params.id } });
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete sermon" });
    }
  });

  app.post("/api/contact", async (req, res) => {
    try {
      const { name, contactInfo, topic, message } = req.body;
      
      // Save to database
      await prisma.contactRequest.create({
        data: {
          name,
          contactInfo,
          topic,
          message,
        },
      });

      const botToken = process.env.TELEGRAM_BOT_TOKEN;
      const chatId = process.env.TELEGRAM_CHAT_ID;

      if (!botToken || !chatId) {
        console.warn("Telegram credentials not configured.");
        return res.status(500).json({ error: "Telegram credentials not configured" });
      }

      const text = `Новая заявка с сайта:\nИмя: ${name}\nКонтакты: ${contactInfo}\nТема: ${topic}\nСообщение: ${message}`;
      
      const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chatId, text }),
      });

      if (!response.ok) {
        throw new Error("Failed to send message to Telegram");
      }

      res.json({ success: true });
    } catch (error) {
      console.error("Error sending message:", error);
      res.status(500).json({ error: "Failed to send message" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.resolve(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
