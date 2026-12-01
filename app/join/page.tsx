import { redirect } from 'next/navigation';
import { collections } from '@/lib/server/mongodb';
import { defaultContactSettings } from '@/lib/contact';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Join Zunoon Club', robots: { index: false, follow: false } };

export default async function Join() {
  let whatsappNumber = defaultContactSettings.whatsappNumber;
  try {
    const col = (await collections()).contact;
    const doc = await col.findOne({ _id: 'primary' });
    if (doc && typeof doc.whatsappNumber === 'string' && doc.whatsappNumber.trim()) {
      whatsappNumber = doc.whatsappNumber;
    }
  } catch (e) {
    console.error('Error fetching contact settings for /join redirect:', e);
  }

  const digits = whatsappNumber.replace(/\D/g, '') || '919712112110';
  const text = encodeURIComponent(
    'Hello Zunoon Club! I would like to join the Annual Membership. Please share registration details.'
  );
  redirect(`https://wa.me/${digits}?text=${text}`);
}
