import type { Metadata } from 'next';
import { LandingPage } from '@/components/landing/LandingPage';
import { getSettings, toPublicSettings } from '@/lib/settings';

// Contact number, video and hotel address come from admin Business Settings and
// are rendered into the HTML on the server, so crawlers and AI tools (which
// don't run JavaScript) see the real admin-set values, never a code default.
// Re-rendered at most every 60s; saving settings also revalidates it at once.
export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Luggage Storage Colombo — Luggage Storage Service Colombo Airport',
  description:
    'Secure, convenient luggage storage near Colombo airport. Drop off your bags in minutes and enjoy exploring the island hands-free and hassle-free.',
  keywords: 'luggage storage, Colombo airport, CMB, bag storage, travel, Hotel Thilon',
  openGraph: {
    title: 'Luggage Storage Colombo — Luggage Storage Service Colombo Airport',
    description: 'Secure, convenient luggage storage near Colombo airport. Drop off your bags in minutes.',
    type: 'website',
  },
};

export default async function HomePage() {
  const settings = toPublicSettings(await getSettings());
  return (
    <LandingPage
      initialSettings={{
        support_whatsapp: settings.support_whatsapp,
        walkthrough_video_id: settings.walkthrough_video_id,
        hotel_location_label: settings.hotel_location_label,
        hotel_location_address: settings.hotel_location_address,
      }}
    />
  );
}
