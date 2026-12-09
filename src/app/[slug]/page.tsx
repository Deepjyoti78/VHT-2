import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { ProjectPage } from '@/components/project-pages';
import { pages } from '@/content/pages';

export const dynamicParams = false;

export function generateStaticParams() {
  return [...Object.keys(pages), 'culture-and-education'].map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = pages[slug];
  return {
    title: p ? `${p.label} | Vrindavan Heritage Tower` : 'Vrindavan Heritage Tower',
    description: p?.description,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === 'culture-and-education') {
    redirect('/exhibitions');
  }
  if (!pages[slug]) {
    notFound();
  }
  return <ProjectPage slug={slug} />;
}
