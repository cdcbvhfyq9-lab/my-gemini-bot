const { Telegraf } = require('telegraf');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const cron = require('node-cron');
const http = require('http');

// 1. RENDER O'CHIB QOLMASLIGI UCHUN SERVER
http.createServer((req, res) => {
  res.write("Bot is running!");
  res.end();
}).listen(process.env.PORT || 3000);

// 2. BOT SOZLAMALARI
const bot = new Telegraf('8348681902:AAFTYd_TkpH2vVFHm777JqiGjRQulDc0uZk');
const genAI = new GoogleGenerativeAI('AIzaSyAOZUGdsTQPVRe-a8K2FdxYpbJrPYkdhiE');
const model = genAI.getGenerativeModel({ model: "gemini-pro" });

const KANAL_ID = '@fomus_9565';

// 3. AI BILAN SUHBAT (LICHKADA)
bot.on('text', async (ctx) => {
  if (ctx.chat.type === 'private') {
    try {
      const result = await model.generateContent(ctx.message.text);
      const response = await result.response;
      await ctx.reply(response.text());
    } catch (e) {
      console.error("AI xatosi:", e);
      ctx.reply("Hozircha javob bera olmayman, birozdan so'ng urinib ko'ring.");
    }
  }
});

// 4. AVTOMATIK POSTLAR (HAR KUNI 09:00, 14:00, 20:00 DA)
cron.schedule('0 9,14,20 * * *', async () => {
  try {
    const prompt = "Telegram kanal uchun texnologiyalar yoki motivatsiya haqida qiziqarli va foydali post yoz o'zbek tilida. Faqat matnni o'zini qaytar.";
    const result = await model.generateContent(prompt);
    const response = await result.response;
    await bot.telegram.sendMessage(KANAL_ID, response.text());
    console.log("Avto-post yuborildi!");
  } catch (e) {
    console.log("Cron xatosi:", e);
  }
});

bot.launch();
console.log("Bot muvaffaqiyatli ishga tushdi! ✅");

