import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { destinationCards, destinationRegions } from '@/lib/destination-cards';
import { hotelGuides } from '@/lib/hotel-guides';
import { SITE_ID, absoluteUrl } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'City Travel Guides: London, Istanbul, Tokyo & More',
  description:
    'Travel guides from London, Istanbul and Tokyo to Dubai, Marrakech and Zanzibar: what to see, where to stay and how to plan each trip.',
  alternates: { canonical: '/destinations/' },
};

// Where-to-stay pages built for this site, keyed by destination slug.
const stayGuides = new Set(hotelGuides.filter((g) => g.site === SITE_ID).map((g) => g.key));

export default function DestinationsPage() {
  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'City and island travel guides',
    itemListElement: destinationCards.map((card, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: `${card.name} travel guide`,
      url: absoluteUrl(`/destinations/${card.slug}/`),
    })),
  };

  return (
    <>
      <JsonLd data={itemList} />
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">City and Island Travel Guides</h1>
        <p className="mt-3 max-w-2xl text-zinc-600 dark:text-zinc-400">
          One guide per destination, from London, Paris and Istanbul to Dubai, Tokyo, Marrakech and the islands of the Indian Ocean. Each covers where to stay, what to see and how to get there, and most add a short day-by-day route.
        </p>

        {destinationRegions.map((region) => {
          const cards = destinationCards.filter((c) => c.region === region);
          if (cards.length === 0) return null;
          return (
            <div key={region} className="mt-12">
              <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">{region}</h2>
              {region === 'Congo' && (
                <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
                  For the Democratic Republic of the Congo and the Republic of the Congo, our sister site{' '}
                  <a className="underline" href="https://www.karibucongo.com/destinations/">Karibu Congo</a> has the fuller guides.
                </p>
              )}
              <div className="mt-5 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
                {cards.map((card) => (
                  <div
                    key={card.slug}
                    className="group overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-zinc-900"
                  >
                    <a href={`/destinations/${card.slug}/`}>
                      <div className="h-32 overflow-hidden">
                        <img src={card.image} alt={card.alt} loading="lazy" className="h-full w-full object-cover transition-transform group-hover:scale-105" />
                      </div>
                      <div className="px-4 pt-4">
                        <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">{card.name} travel guide</h3>
                        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{card.blurb}</p>
                      </div>
                    </a>
                    <div className="space-y-1 px-4 pb-4 pt-2 text-sm">
                      {stayGuides.has(card.slug) && (
                        <a className="block text-zinc-700 underline dark:text-zinc-300" href={`/hotels/where-to-stay-in-${card.slug}/`}>
                          Where to stay in {card.name}
                        </a>
                      )}
                      {card.karibuCongoUrl && (
                        <a className="block text-zinc-700 underline dark:text-zinc-300" href={card.karibuCongoUrl}>
                          {card.name} on Karibu Congo
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </section>
    </>
  );
}
