const { Telegraf } = require('telegraf');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const cron = require('node-cron');

const bot = new Telegraf('8348681902:AAFTYd_TkpH2vVFHm777JqiGjRQulDc0uZk');
const genAI = new GoogleGenerativeAI('AIzaSyAOZUGdsTQPVRe-a8K2FdxYpbJrPYkdhiE');
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

const KANAL_ID = '@fomus_9565';

// AI bilan suhbat
bot.on('text', async (ctx) => {
  try {
    const result = await model.generateContent(ctx.message.text);
    await ctx.reply(result.response.text());
  } catch (e) {
    console.error(e);
    ctx.reply("Hozircha javob bera olmayman...");
  }
});

// Avtomatik postlar (Har kuni 3 marta)
cron.schedule('0 9,14,20 * * *', async () => {
  try {
    const prompt = "Kanal uchun qiziqarli motivatsion post yoz o'zbek tilida.";
    const result = await model.generateContent(prompt);
    await bot.telegram.sendMessage(KANAL_ID, result.response.text());
  } catch (e) {
    console.log("Cron xatosi:", e);
  }
});

bot.launch();
console.log("Bot ishga tushdi!");
