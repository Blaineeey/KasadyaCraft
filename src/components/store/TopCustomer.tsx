import NameTag from '@/components/ui/NameTag'
import Panel from '@/components/ui/Panel'
import { getTopCustomer } from '@/lib/recent-purchases'
import PlayerHead from './PlayerHead'
import s from './StorePage.module.css'

/**
 * "Top customer" in the /store sidebar: whoever spent the most this month (server clock), drawn as a bust of their
 * skin with a floating name tag. The amount is never shown or sent to the page (src/lib/recent-purchases.ts).
 * Hidden without TEBEX_PLUGIN_SECRET or when Tebex is down. Owner: STORE ENGINEER.
 */
export default async function TopCustomer({ className }: { className?: string }) {
  const top = await getTopCustomer()
  if (!top) return null

  return (
    <Panel as="section" material="obsidian" padding="sm" title="Top customer" titleAs="h3" titleIcon="trophy" className={className}>
      <div className={s.top}>
        <div className={s.topStage}>
          <NameTag prefix={top.player ? '#1' : undefined} className={s.topTag}>
            {top.player ?? 'Your name here?'}
          </NameTag>
          <PlayerHead name={top.player} kind="bust" size={144} className={s.topBust} />
        </div>
        <p className={s.topCaption}>
          {top.player ? (
            <>
              Top supporter of <strong>{top.month}</strong>. Thank you for keeping the server running!
            </>
          ) : (
            <>
              Nobody has taken the spot in <strong>{top.month}</strong> yet. Your purchase could put you here.
            </>
          )}
        </p>
      </div>
    </Panel>
  )
}
