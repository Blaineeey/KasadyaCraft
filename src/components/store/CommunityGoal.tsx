import Panel from '@/components/ui/Panel'
import XpBar from '@/components/ui/XpBar'
import { getCommunityGoal } from '@/lib/tebex'
import s from './StorePage.module.css'

/**
 * The active Tebex community goal (Tebex: Engagement > Community Goals) as an XP bar in the /store sidebar.
 * Only the percentage is shown, never the money. Hidden when no goal is active. Owner: STORE ENGINEER.
 */
export default async function CommunityGoal({ className }: { className?: string }) {
  const goal = await getCommunityGoal()
  if (!goal) return null

  return (
    <Panel as="section" material="deepslate" padding="sm" title="Community goal" titleAs="h3" titleIcon="flag" className={className}>
      <div className={s.goal}>
        <p className={s.goalHead}>
          <span className={s.goalName}>{goal.name}</span>
          <span className={s.goalPct}>{goal.percent}%</span>
        </p>
        <XpBar value={goal.percent} max={100} label={`${goal.name}: ${goal.percent}% reached`} segments={10} />
        <p className={s.goalNote}>Every purchase fills the bar a little more.</p>
      </div>
    </Panel>
  )
}
