import type { Metadata } from 'next';
import EstateMapClient from './EstateMapClient';
import { GREENVIEW_COURT_2_DATA } from '@/data/greenviewCourt2Data';

export function generateStaticParams() {
  return [{ slug: 'greenview-court-2' }];
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  if (slug === 'greenview-court-2') {
    return {
      title: `${GREENVIEW_COURT_2_DATA.name} - Interactive Digital Site Map | EliteHub Properties`,
      description: `Explore the interactive Google Earth satellite site map and plot allocations for ${GREENVIEW_COURT_2_DATA.name}, ${GREENVIEW_COURT_2_DATA.location}. Check plot availability and reserve directly.`,
      openGraph: {
        title: `${GREENVIEW_COURT_2_DATA.name} - Interactive Digital Site Map`,
        description: `Explore plot allocations and reserve directly on the digital sitemap of ${GREENVIEW_COURT_2_DATA.name}.`,
        url: `https://elitehubproperties.com/map/${slug}`,
        siteName: 'EliteHub Properties',
        type: 'website',
      },
    };
  }

  return {
    title: 'Estate Digital Site Map | EliteHub Properties',
    description: 'Explore our interactive estate layout and digital sitemaps.',
  };
}

export default async function EstateMapPage({ params }: PageProps) {
  const { slug } = await params;
  return <EstateMapClient slug={slug} />;
}
