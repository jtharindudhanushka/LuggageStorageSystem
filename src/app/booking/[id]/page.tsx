import { redirect } from 'next/navigation';

/**
 * Used to be a hardcoded demo page (fake booking, fake "+94 71 …" phone) that
 * every real booking link landed on — including the confirmation QR, which
 * encodes {origin}/booking/{id}. The confirmation page is the real, live view
 * of a booking, so send everyone there.
 */
export default async function BookingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  redirect(`/booking/${encodeURIComponent(id)}/confirmation`);
}
