// Vercel Serverless Function — verifies KayoSell Pro access codes against env var.
// Zero codes or secrets are ever committed to source control.
export default function handler(req, res) {
  if (typeof res.setHeader === 'function') {
    res.setHeader('Cache-Control', 'no-store');
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ ok: false, error: 'Invalid JSON request body.' });
    }
  }

  const rawCode = String(body?.code || '').trim().toUpperCase();
  if (!rawCode) {
    return res.status(400).json({ ok: false, error: 'Please enter an access code.' });
  }

  const allowed = String(process.env.KAYOSELL_PRO_CODES || '')
    .split(',')
    .map((c) => c.trim().toUpperCase())
    .filter(Boolean);

  if (allowed.length === 0) {
    return res.status(503).json({
      ok: false,
      error: 'Unlock service is being initialized. Message WhatsApp +213 780 12 18 40 for instant access.',
    });
  }

  if (allowed.includes(rawCode)) {
    return res.status(200).json({
      ok: true,
      unlocked: true,
      tier: 'pro',
      message: 'KayoSell Pro Launch Vault unlocked! All watermark-free exports, Pixels, CSV reports, and Pro scripts are now active in this browser.',
    });
  }

  return res.status(401).json({
    ok: false,
    error: 'Invalid access code. Double-check your code or message support on WhatsApp (+213 793 25 27 10).',
  });
}
