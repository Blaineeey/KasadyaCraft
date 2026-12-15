import Panel from '@/components/ui/Panel'
import PixelButton from '@/components/ui/PixelButton'
import { site } from '@/lib/site'
import { CHECKOUT_MODE, STORE_CHECKOUT_URL } from '@/lib/store'
import s from './StorePage.module.css'

/**
 * "Need help?" in the /store sidebar: how paying works, and Discord for questions or paying staff directly.
 * Payments (owner 2026-12-09): every web purchase goes through Tebex; paying staff directly in Discord is still allowed.
 * Owner: STORE ENGINEER.
 */
export default function StoreHelp({ className }: { className?: string }) {
  const webOpen = CHECKOUT_MODE !== 'off'

  return (
    <Panel as="section" material="darkwood" padding="sm" title="Need help?" titleAs="h3" titleIcon="chat" className={className}>
      <div className={s.help}>
        {webOpen ? (
          <p>
            Every purchase goes through{' '}
            {STORE_CHECKOUT_URL ? (
              <a href={STORE_CHECKOUT_URL} target="_blank" rel="noopener noreferrer">
                Tebex
              </a>
            ) : (
              'Tebex'
            )}
            , in US dollars. Items arrive in game while you are online.
          </p>
        ) : (
          <p>The web store is opening soon. Everything on this page will be sold there, in US dollars.</p>
        )}
        <p>Not sure what to get, or prefer to pay a staff member directly? Ask in Discord.</p>
        <PixelButton variant="discord" icon="chat" href={site.discord} block>
          Ask in Discord
        </PixelButton>
      </div>
    </Panel>
  )
}
