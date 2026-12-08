import type { Metadata } from 'next'
import ContentBlocks from '@/components/content/ContentBlocks'
import PageHero from '@/components/shell/PageHero'
import Badge from '@/components/ui/Badge'
import Panel from '@/components/ui/Panel'
import { formatWikiDate } from '@/components/wiki/format'
import s from '@/components/wiki/WikiArticle.module.css'
import { patchNotes } from '@/content/patch-notes'
import { pageMetadata } from '@/lib/seo'
import { site } from '@/lib/site'

/*
 * /patch-notes. Every server update, newest first. Text lives in src/content/patch-notes.ts
 * (the same notes are posted to Discord).
 */
export const metadata: Metadata = pageMetadata({
  title: 'Patch notes',
  description: `What changed on ${site.name}: new features, fixes and balance changes, newest first.`,
  path: '/patch-notes',
})

export default function PatchNotesPage() {
  const latest = patchNotes[0]

  return (
    <>
      <PageHero
        scene="bookshelf"
        title="Patch notes"
        eyebrow="Server updates"
        icon="scroll"
        lead="Everything new on Survival, newest first."
        crumbs={[{ label: 'Patch notes' }]}
      >
        {latest ? (
          <Badge tone="teal">
            <time dateTime={latest.date}>Latest {formatWikiDate(latest.date)}</time>
          </Badge>
        ) : null}
      </PageHero>

      <div className="kc-container kc-section">
        <div className={s.main}>
          {patchNotes.map((note) => (
            <Panel
              key={note.slug}
              as="article"
              id={note.slug}
              material="deepslate"
              padding="lg"
              title={note.title}
              titleIcon="scroll"
              aria-label={note.title}
            >
              <div className={s.body}>
                <p>
                  <Badge tone="gold">
                    <time dateTime={note.date}>{formatWikiDate(note.date)}</time>
                  </Badge>
                </p>
                <p>{note.summary}</p>
                <ContentBlocks blocks={note.body} tone="dark" />
              </div>
            </Panel>
          ))}
        </div>
      </div>
    </>
  )
}
