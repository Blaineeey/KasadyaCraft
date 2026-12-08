import Link from 'next/link'
import type { ReactNode } from 'react'
import { site } from '@/lib/site'
import { CHECKOUT_MODE } from '@/lib/store'
import s from './StorePage.module.css'

const webOpen = CHECKOUT_MODE !== 'off'

/*
 * OWNER PLACEHOLDERS in this file (search for "PLACEHOLDER"):
 * - refund policy (must be written by the owner before real-money sales open)
 * Ranks are sold only on the web store since 2026-11-28 (src/lib/store.ts header). Every answer must read
 * right with the checkout open and with it off (store waiting for Tebex approval: "opening soon").
 * Since 2026-12-09 /store lists only what the web store sells (owner), so the answers are about those items only:
 * no Tokens, Points or in-game shop questions here. Same day (owner): all web purchases go through Tebex, and paying
 * staff directly through Discord is still allowed.
 */
const faqs: { q: string; a: ReactNode }[] = [
  {
    q: 'How do I pay?',
    a: webOpen ? (
      <>
        Everything on this page is sold on our web store, in US dollars. Add it to your list, type your username and press{' '}
        <strong>Checkout on Tebex</strong>. Tebex is our payment partner: you pay on their page and we never see your card
        details. Would you rather pay a staff member directly? Message us in{' '}
        <a href={site.discord} target="_blank" rel="noopener noreferrer">
          Discord
        </a>{' '}
        and we will sort it out with you there.
      </>
    ) : (
      <>
        Everything on this page will be sold on our web store, which is opening soon. Prices are in US dollars. When it opens
        we will say so in{' '}
        <a href={site.discord} target="_blank" rel="noopener noreferrer">
          Discord
        </a>{' '}
        and you will be able to buy on this page.
      </>
    ),
  },
  {
    q: 'Is this pay-to-win?',
    a: (
      <>
        A rank gives real perks: more plots, homes and stalls, extra commands and a rank kit. Every perk is listed on this page,
        so you can see exactly what you get before you buy. The gear from the crate keys and set bundles is exactly as strong
        as netherite, which you can also make in game, never stronger. Nothing here is needed to play.
      </>
    ),
  },
  {
    q: 'When do I get what I bought?',
    a: (
      <>
        {webOpen ? 'Purchases arrive' : 'When the web store opens, purchases will arrive'} in Survival automatically for the
        username you type at checkout, while you are online. Bedrock players type their name with the dot in front, like{' '}
        <code>.Steve</code>. Your rank shows in the hub and in Survival. A key or a set bundle needs one free inventory slot. A
        set bundle comes as one shulker box with every piece inside: place it and open it to unpack.
      </>
    ),
  },
  {
    q: 'Can I get a refund?',
    a: (
      <>
        A key or bundle never arrived, or something looks wrong? Tell staff in our Discord with your username and what you
        bought, and they will look at it. {/* PLACEHOLDER: owner writes the real refund policy */}
      </>
    ),
  },
  {
    q: 'Do ranks expire?',
    a: <>No. Ranks are permanent. A rank you already own stays yours.</>,
  },
  {
    q: 'Can I skip straight to MVP++?',
    a: (
      <>
        Yes. On our web store{webOpen ? '' : ', which is opening soon,'} you can buy any rank directly, no need to buy the ones
        below it first. Every rank includes everything in the ranks below it. Bought a lower rank on the web store before? Then
        a higher one costs only the difference.
      </>
    ),
  },
  {
    q: 'What are the odds in the crates?',
    a: (
      <>
        Tap a key in the store to see its main chances. The odds for every reward are on the wiki:{' '}
        <Link href="/wiki/crates#cosmetic-crates">Cosmetic crates</Link>. Want a whole set without the luck? Get its set
        bundle.
      </>
    ),
  },
  {
    q: 'Something went wrong with a purchase.',
    a: (
      <>
        Do not worry. Take a screenshot if you can and message us in{' '}
        <a href={site.discord} target="_blank" rel="noopener noreferrer">
          Discord
        </a>
        . Tell us your username and what you bought.
      </>
    ),
  },
]

/** Store questions as signposts you can open. Native <details>, works without JS. Owner: STORE ENGINEER. */
export default function StoreFaq() {
  return (
    <div className={s.faq}>
      {faqs.map((f) => (
        <details key={f.q} className={s.faqItem}>
          <summary className={s.faqQ}>{f.q}</summary>
          <div className={s.faqA}>{f.a}</div>
        </details>
      ))}
    </div>
  )
}
