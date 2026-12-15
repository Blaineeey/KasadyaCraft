'use client'

import { useServerStatus } from '@/components/interactive/useServerStatus'
import s from './StorePage.module.css'

/**
 * Live "Players online" number for the /store stat cards. Shares the page's one status poller.
 * Honest states only (checking, online, offline, unknown): never a made-up number. Owner: STORE ENGINEER.
 */
export default function PlayersOnlineStat() {
  const { status, loading } = useServerStatus()

  let value = '...'
  let sub = 'Pinging the server'
  if (status && status.source !== 'stub') {
    if (status.online) {
      value = String(status.players.online)
      sub = `of ${status.players.max} slots`
    } else {
      value = 'Offline'
      sub = 'Restarting? Check Discord'
    }
  } else if (!loading) {
    value = 'No signal'
    sub = 'Try joining anyway'
  }

  return (
    <>
      <span className={s.statValue}>{value}</span>
      <span className={s.statSub}>{sub}</span>
    </>
  )
}
