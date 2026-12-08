import type { Metadata } from 'next'
import PageHero from '@/components/shell/PageHero'
import PackageDialog from '@/components/store/PackageDialog'
import RankCompare from '@/components/store/RankCompare'
import RecentPurchases from '@/components/store/RecentPurchases'
import ShoppingList from '@/components/store/ShoppingList'
import StoreBrowser from '@/components/store/StoreBrowser'
import StoreFaq from '@/components/store/StoreFaq'
import StoreProvider from '@/components/store/StoreProvider'
import StoreSprite from '@/components/store/StoreSprite'
import s from '@/components/store/StorePage.module.css'
import Panel from '@/components/ui/Panel'
import PixelButton from '@/components/ui/PixelButton'
import PixelIcon from '@/components/ui/PixelIcon'
import { site } from '@/lib/site'
import { CHECKOUT_MODE, STORE_CHECKOUT_URL } from '@/lib/store'
import { pageMetadata } from '@/lib/seo'

/*
 * /store. Owner: STORE ENGINEER. Data: src/lib/store.ts (single source of truth).
 * Contract and content rules: docs/SITE_PLAN.md
 * Since 2026-12-09 (owner: "only include the things that are for sale, dont include the in game items") the page lists
 * only what the web store sells: ranks, the Cardael / Eagle Ascendant / Aurion crate keys and the set bundles. The
 * currency guide, the Tokens ladder and the Support tab are gone; in-game prices live on the wiki (/wiki/crates etc.).
 * Payments (owner 2026-12-09): every web purchase goes through Tebex; paying staff directly in Discord is still allowed.
 */
export const metadata: Metadata = pageMetadata({
  title: 'Store',
  description: `Ranks, cosmetic crate keys and full set bundles for KasadyaCraft, sold on our web store${
    CHECKOUT_MODE === 'off' ? ', opening soon' : ''
  }. See exactly what each one gives you before you buy.`,
  path: '/store',
})

export default function StorePage() {
  const webOpen = CHECKOUT_MODE !== 'off'

  return (
    <>
      <PageHero
        scene="market"
        eyebrow="Ranks, crate keys and set bundles"
        title="The Store"
        icon="chest"
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Store' }]}
        lead={
          webOpen
            ? 'Everything here is sold on our web store: ranks, the Cardael, Eagle Ascendant and Aurion crate keys, and full set bundles. Tap any item to see exactly what it gives you.'
            : 'Everything here will be sold on our web store, which is opening soon: ranks, the Cardael, Eagle Ascendant and Aurion crate keys, and full set bundles. Tap any item to see exactly what it gives you.'
        }
      >
        <PixelButton href="#browse" variant="gold" icon="chest">
          Browse the store
        </PixelButton>
        <PixelButton href="#compare" variant="wood" icon="crown">
          Compare ranks
        </PixelButton>
      </PageHero>

      <StoreProvider>
        <div className="kc-container">
          <section id="browse" className={s.section} aria-labelledby="browse-title">
            <h2 id="browse-title" className={s.sectionTitle}>
              <StoreSprite shape="shulker" size={32} /> Browse the store
            </h2>

            <Panel material="darkwood" padding="sm" aria-label="How paying works">
              <div className={s.statusLine}>
                <PixelIcon name="lantern" size={24} />
                {webOpen ? (
                  <span>
                    <strong>Web store: open.</strong> Add what you want to your list and check out
                    {STORE_CHECKOUT_URL ? (
                      <>
                        {' '}
                        here or on{' '}
                        <a href={STORE_CHECKOUT_URL} target="_blank" rel="noopener noreferrer">
                          our Tebex store
                        </a>
                      </>
                    ) : null}
                    . Every purchase goes through Tebex, in US dollars. Prefer to pay a staff member directly?
                    Ask in{' '}
                    <a href={site.discord} target="_blank" rel="noopener noreferrer">
                      our Discord
                    </a>
                    .
                  </span>
                ) : (
                  <span>
                    <strong>Web store: opening soon.</strong> Everything on this page will be sold there, in US dollars.
                  </span>
                )}
              </div>
            </Panel>

            <StoreBrowser />
          </section>
        </div>

        <PackageDialog />
        <ShoppingList />
      </StoreProvider>

      <div className="kc-container">
        {/* Newest Tebex payments (web + direct payments recorded in Tebex). Hidden without TEBEX_PLUGIN_SECRET. */}
        <RecentPurchases />

        <section id="compare" className={s.section} aria-labelledby="compare-title">
          <h2 id="compare-title" className={s.sectionTitle}>
            <StoreSprite shape="banner5" size={32} /> Compare the ranks
          </h2>
          <Panel material="deepslate" padding="sm">
            <RankCompare />
          </Panel>
        </section>

        <section id="faq" className={s.section} aria-labelledby="faq-title">
          <h2 id="faq-title" className={s.sectionTitle}>
            <PixelIcon name="book" size={32} /> Store questions
          </h2>
          <Panel material="deepslate" padding="sm">
            <StoreFaq />
          </Panel>
        </section>

        <section className={s.section} aria-labelledby="store-help-title">
          <Panel material="darkwood" padding="md">
            <div className={s.cta}>
              <div className={s.ctaText}>
                <h2 id="store-help-title" className={s.ctaTitle}>
                  Not sure what to get?
                </h2>
                <p>Ask in Discord. Tell us how you like to play and someone will point you to the right thing.</p>
              </div>
              <PixelButton variant="discord" icon="chat" href={site.discord}>
                Ask in Discord
              </PixelButton>
            </div>
          </Panel>
        </section>
      </div>
    </>
  )
}
