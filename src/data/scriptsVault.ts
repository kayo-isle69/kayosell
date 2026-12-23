export interface ScriptItem {
  id: string;
  category: 'ad-hook' | 'video-script' | 'confirm-call' | 'whatsapp-close';
  lang: 'dz' | 'fr' | 'en';
  title: string;
  body: string;
  proOnly?: boolean;
}

export const SCRIPTS_PREVIEW: ScriptItem[] = [
  {
    id: 'dz-hook-1',
    category: 'ad-hook',
    lang: 'dz',
    title: 'هوك إعلاني (دارجة جزائرية) — حل المشكلة في 3 ثواني',
    body: '«إذا راك تعاني من [المشكلة] كل يوم وصرفت دراهمك على حوايج ما ينفعوش… شوف هاد الحل اللي راهو داير حالة في 58 ولاية! التوصيل لباب الدار والدفع حتى تشوف سلعتك بعينيك 👇»',
  },
  {
    id: 'dz-confirm-1',
    category: 'confirm-call',
    lang: 'dz',
    title: 'سكربت مكالمة تأكيد الطلبية (يرفع التأكيد لـ +75%)',
    body: '«السلام عليكم أستاذ/أستاذة [الاسم]، معاك [اسم المتجر]. عيطنالك باش نأكدولك الطلبية تاع [المنتج] اللي دومونديتها اليوم بـ [السعر] دج. بغيت نسقسيك برك: تفضل التوصيل للمكتب (Stop Desk بـ [سعر المكتب] دج أرخص وأسرع) ولا لباب الدار؟ ووقتاش تكون متواجد باش الليفرور ما يديرونجيكش؟»',
  },
  {
    id: 'fr-hook-1',
    category: 'ad-hook',
    lang: 'fr',
    title: 'Hook Vidéo Facebook/TikTok — Contraste Avant/Après',
    body: '«Arrêtez de payer 3x trop cher pour [problème quotidien]. Voici comment régler ça en 60 secondes chez vous — paiement à la livraison disponible dans les 58 wilayas, vérifiez avant de payer 👇»',
  },
  {
    id: 'fr-wa-1',
    category: 'whatsapp-close',
    lang: 'fr',
    title: 'Message WhatsApp de Relance (Client qui ne répond pas)',
    body: '«Bonjour [Prénom] 👋 Votre commande de [Produit] est prête à être expédiée aujourd’hui. Nous avons essayé de vous joindre par téléphone. Répondez simplement "OUI" ici pour confirmer votre livraison (Stop Desk ou Domicile) et bloquer votre prix promo !»',
  },
  {
    id: 'en-hook-1',
    category: 'ad-hook',
    lang: 'en',
    title: 'Scroll-Stopper UGC Hook — Problem + Proof',
    body: '"I wasted $120 trying to fix [problem] until I found this tiny tool. Watch what happens in the first 10 seconds — link below while our launch batch is still in stock."',
  },
  {
    id: 'en-wa-1',
    category: 'whatsapp-close',
    lang: 'en',
    title: 'Abandoned Order / DM Closer (Global)',
    body: '"Hey [Name]! Saw you checked out [Product] earlier. Quick question — were you looking for the standard pack or the 2x bundle? I can lock in free shipping for the next 2 hours if you want to grab it now."',
  },
  {
    id: 'dz-pro-1',
    category: 'video-script',
    lang: 'dz',
    title: 'سكريبت فيديو Reels/TikTok مدته 25 ثانية (عالي التحويل)',
    body: '[0-3s] لقطة قريبة للمشكلة: «تكره كي يصرا هاد الشي؟» | [3-12s] إظهار المنتج أثناء الاستعمال الفعلي | [12-19s] ذكر 3 فوائد سريعة + الضمان | [19-25s] عرض السعر + «كليكي لتحت وعمر اسمك ورقمك في 10 ثواني، التوصيل لـ 58 ولاية والدفع عند الاستلام».',
    proOnly: true,
  },
  {
    id: 'dz-pro-2',
    category: 'whatsapp-close',
    lang: 'dz',
    title: 'رسالة واتساب لتقليل الروتور قبل خروج الليفرور',
    body: '«مرحبا [الاسم] 🚚 طلبيتك تاع [المنتج] راهي وصلت لولاية [الولاية] وغدوة الصباح يعيطلك الموزع. المبلغ الإجمالي [المبلغ] دج. ربي يحفظك خلي التليفون مفتوح باش تستلمها بدون تأخير 🙏»',
    proOnly: true,
  },
  {
    id: 'fr-pro-1',
    category: 'confirm-call',
    lang: 'fr',
    title: 'Script Anti-Retour (Validation Sérieuse en 20s)',
    body: '«Parfait [Prénom], le colis part aujourd’hui avec [Yalidine/ZR Express]. Le livreur vous appellera d’un numéro inconnu sous 24-48h. Est-ce que vous pouvez garder le montant exact ([Total] DA) prêt ou prévenir quelqu’un à la maison ? Merci beaucoup !»',
    proOnly: true,
  },
  {
    id: 'en-pro-1',
    category: 'video-script',
    lang: 'en',
    title: '30-Second Direct-Response Ad Structure (PAS Framework)',
    body: '[0-4s Pain] Show the exact frustration visually. [4-12s Agitate] Show why cheap alternatives fail. [12-22s Solution] Live unboxing + real result in 1 take. [22-30s Offer + CTA] "No subscription, risk-free guarantee — tap Shop Now before tonight’s cutoff."',
    proOnly: true,
  },
];
