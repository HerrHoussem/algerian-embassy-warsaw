import Site from '../../site';

export default async function Inner({
  params,
}: {
  params: Promise<{
    locale: string;
    slug: string[];
  }>;
}) {
  const { locale, slug } = await params;

  return <Site locale={locale} page={slug.join('/')} />;
}
