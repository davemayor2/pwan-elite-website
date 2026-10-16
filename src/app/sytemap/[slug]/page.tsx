import EstateMapClient from '@/app/map/[slug]/EstateMapClient';
import { GREENVIEW_COURT_2_DATA } from '@/data/greenviewCourt2Data';
import type { Metadata } from 'next';

export function generateStaticParams() {
  return [{ slug: 'greenview-court-2' }];
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params: _params }: PageProps): Promise<Metadata> {
  return {
    title: `${GREENVIEW_COURT_2_DATA.name} - Interactive Digital Sytemap | EliteHub Properties`,
    description: `Explore plot allocations on the digital sitemap of ${GREENVIEW_COURT_2_DATA.name}.`,
  };
}

export default async function SytemapAliasPage({ params }: PageProps) {
  const { slug } = await params;
  return <EstateMapClient slug={slug} />;
}
