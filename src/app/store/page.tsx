import type { Metadata } from 'next'
import PageHero from '@/components/shell/PageHero'
import CategoryNav from '@/components/store/CategoryNav'
import CommunityGoal from '@/components/store/CommunityGoal'
import ListBar from '@/components/store/ListBar'
import PackageDialog from '@/components/store/PackageDialog'
import RankCompare from '@/components/store/RankCompare'
import RecentPurchases from '@/components/store/RecentPurchases'
import ShoppingList from '@/components/store/ShoppingList'
import StoreBrowser from '@/components/store/StoreBrowser'
import StoreFaq from '@/components/store/StoreFaq'
import StoreHelp from '@/components/store/StoreHelp'
import StoreProvider from '@/components/store/StoreProvider'
import StoreSprite from '@/components/store/StoreSprite'
import StoreStats from '@/components/store/StoreStats'
import TopCustomer from '@/components/store/TopCustomer'
import s from '@/components/store/StorePage.module.css'
import Panel from '@/components/ui/Panel'
import PixelButton from '@/components/ui/PixelButton'
import PixelIcon from '@/components/ui/PixelIcon'
import { CHECKOUT_MODE } from '@/lib/store'
import { pageMetadata } from '@/lib/seo'

/*
 * /store. Owner: STORE ENGINEER. Data: src/lib/store.ts (single source of truth).
 * Contract and content rules: docs/SITE_PLAN.md
 * Since 2026-12-09 (owner: "only include the things that are for sale, dont include the in game items") the page lists
 * only what the web store sells: ranks, the Cardael / Eagle Ascendant / Aurion / Star Devourer (2026-12-22) crate keys
 * and the set bundles. The
 * currency guide, the Tokens ladder and the Support tab are gone; in-game prices live on the wiki (/wiki/crates etc.).
 * Payments (owner 2026-12-09): every web purchase goes through Tebex; paying staff directly in Discord is still allowed.
 * Layout (owner 2026-12-15: "keep the theme and style, web structure similar to" a server web store): stat cards under
 * the hero, then a two-column store from 64rem: sidebar (categories, top customer, community goal, help) beside the
 * list bar, item window and recent buyers. Phones stack it as categories, items, recent buyers, then the sidebar.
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
            ? 'Everything here is sold on our web store: ranks, the Cardael, Eagle Ascendant, Aurion and Star Devourer crate keys, and full set bundles. Tap any item to see exactly what it gives you.'
            : 'Everything here will be sold on our web store, which is opening soon: ranks, the Cardael, Eagle Ascendant, Aurion and Star Devourer crate keys, and full set bundles. Tap any item to see exactly what it gives you.'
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
          <StoreStats />

          <section id="browse" className={s.shop} aria-labelledby="browse-title">
            <h2 id="browse-title" className={`${s.sectionTitle} ${s.shopTitle}`}>
              <StoreSprite shape="shulker" size={32} /> Browse the store
            </h2>

            <ListBar className={s.shopBar} />
            <CategoryNav className={s.shopNav} />

            <div className={s.shopMain}>
              <StoreBrowser />
              {/* Newest Tebex payments (web + direct payments recorded in Tebex). Hidden without TEBEX_PLUGIN_SECRET. */}
              <RecentPurchases />
            </div>

            <div className={s.shopSide}>
              <TopCustomer />
              <CommunityGoal />
              <StoreHelp />
            </div>
          </section>
        </div>

        <PackageDialog />
        <ShoppingList />
      </StoreProvider>

      <div className="kc-container">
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
      </div>
    </>
  )
}
