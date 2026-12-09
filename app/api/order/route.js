// app/api/order/route.js
const PRICE = 2200;
const DELIVERY = 100;
const MAX_QTY = 20;

export async function POST(req) {
  const { TG_TOKEN, TG_CHAT_ID } = process.env;
  if (!TG_TOKEN || !TG_CHAT_ID) {
    console.error('Missing TG_TOKEN or TG_CHAT_ID');
    return Response.json({ ok: false, error: 'Server config error' }, { status: 500 });
  }

  let body = {};
  try {
    body = (await req.json()) || {};
  } catch {
    return Response.json({ ok: false, error: 'ভুল তথ্য' }, { status: 400 });
  }

  // honeypot: বট হলে চুপচাপ সফল দেখাও
  if (body.website) return Response.json({ ok: true });

  const name = String(body.name || '').trim().slice(0, 100);
  const phone = String(body.phone || '').trim();
  const address = String(body.address || '').trim().slice(0, 300);

  if (!name || !address || !/^01[3-9][0-9]{8}$/.test(phone)) {
    return Response.json({ ok: false, error: 'ভুল তথ্য' }, { status: 400 });
  }

  const qty = Math.min(Math.max(parseInt(body.quantity) || 1, 1), MAX_QTY);
  const subtotal = PRICE * qty;
  const total = subtotal + DELIVERY;

  const text =
`🛒 নতুন অর্ডার!
নাম: ${name}
মোবাইল: ${phone}
ঠিকানা: ${address}
পণ্য: পাইওনিয়ার P3355 × ${qty}
সাবটোটাল: ৳${subtotal}
ডেলিভারি: ৳${DELIVERY}
সর্বমোট: ৳${total}
(ক্যাশ অন ডেলিভারি)`;

  // ব্যাকআপ: Telegram ফেইল করলেও Vercel logs-এ অর্ডার থাকবে
  console.log('ORDER', JSON.stringify({ name, phone, address, qty, total }));

  try {
    const r = await fetch(`https://api.telegram.org/bot${TG_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: TG_CHAT_ID, text }),
    });
    if (!r.ok) throw new Error(`Telegram ${r.status}: ${await r.text()}`);

    return Response.json({ ok: true });
  } catch (e) {
    console.error(e);
    return Response.json({ ok: false, error: 'পাঠানো যায়নি' }, { status: 500 });
  }
}