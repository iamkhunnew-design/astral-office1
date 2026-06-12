require('dotenv').config();
const express = require('express');
const cors = require('cors');
const Anthropic = require('@anthropic-ai/sdk');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ──────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ── Anthropic client ────────────────────────────────────────
const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// ── API: Fortune (solo) ─────────────────────────────────────
app.post('/api/fortune', async (req, res) => {
  const { name, zodiac, element, animal, dept, focus } = req.body;

  if (!zodiac || !element) {
    return res.status(400).json({ error: 'กรุณาระบุข้อมูลให้ครบ' });
  }

  try {
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 400,
      messages: [{
        role: 'user',
        content: `คุณเป็นนักพยากรณ์ดวงชะตาผู้เชี่ยวชาญ ตอบเป็นภาษาไทย ห้ามใช้ emoji ห้ามใส่หัวข้อ เขียนเป็น 2 ย่อหน้า ย่อหน้าละ 2 ประโยค

${name} ราศี${zodiac} ธาตุจีน${element} ปีแห่ง${animal} แผนก${dept || 'ไม่ระบุ'} อยากรู้เรื่อง${focus}

ทำนายดวงชะตาการทำงานที่เจาะจง มีพลัง อ้างอิงธาตุและราศีจริง ห้ามพูดทั่วไป`
      }]
    });

    res.json({ text: message.content[0].text });
  } catch (err) {
    console.error('Fortune API error:', err.message);
    res.status(500).json({ error: 'ไม่สามารถเรียกดวงได้ กรุณาลองใหม่' });
  }
});

// ── API: Boss compatibility ─────────────────────────────────
app.post('/api/boss-fortune', async (req, res) => {
  const { myName, myZodiac, myElement, bossName, bossZodiac, bossElement, compatScore, compatLevel } = req.body;

  if (!myElement || !bossElement) {
    return res.status(400).json({ error: 'กรุณาระบุข้อมูลให้ครบ' });
  }

  try {
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 400,
      messages: [{
        role: 'user',
        content: `คุณเป็นที่ปรึกษาด้านพลังงานในที่ทำงาน ตอบภาษาไทย ห้าม emoji ห้ามหัวข้อ เขียน 2 ย่อหน้า ย่อหน้าละ 2 ประโยค

${myName} ธาตุ${myElement} ราศี${myZodiac} จะพรีเซนให้ ${bossName} ธาตุ${bossElement} ราศี${bossZodiac}
ความเข้ากัน ${compatScore}/100 (${compatLevel})

ย่อหน้าแรก: ปฏิสัมพันธ์ของธาตุทั้งสองและลักษณะการตัดสินใจของหัวหน้า
ย่อหน้าสอง: กลยุทธ์การนำเสนอที่เจาะจง ควรพูดอะไรก่อน และสิ่งที่ต้องระวัง`
      }]
    });

    res.json({ text: message.content[0].text });
  } catch (err) {
    console.error('Boss fortune API error:', err.message);
    res.status(500).json({ error: 'ไม่สามารถวิเคราะห์ได้ กรุณาลองใหม่' });
  }
});

// ── Catch-all: serve index.html ─────────────────────────────
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ── Start ────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✨ Astral Office running at http://localhost:${PORT}`);
});
