import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {dataset, projectId} from './project'
import {schemaTypes} from './schemaTypes'

// Site settings and the four pages are fixed: editors change them but cannot add or delete them.
const FIXED_TYPES = ['siteSettings', 'page']
const PAGES = [
  {id: 'page-home', title: 'Home'},
  {id: 'page-for-advisors', title: 'For Advisors'},
  {id: 'page-about-us', title: 'About Us'},
  {id: 'page-contact', title: 'Contact'},
]

export default defineConfig({
  name: 'default',
  title: 'Pacific Premier Insurance Associates',
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Website')
          .items([
            S.listItem()
              .title('Pages')
              .child(
                S.list()
                  .title('Pages')
                  .items(
                    PAGES.map((p) =>
                      S.listItem().title(p.title).id(p.id).child(S.document().schemaType('page').documentId(p.id).title(p.title)),
                    ),
                  ),
              ),
            S.documentTypeListItem('teamMember').title('Team'),
            S.divider(),
            S.listItem()
              .title('Site settings')
              .id('siteSettings')
              .child(S.document().schemaType('siteSettings').documentId('siteSettings').title('Site settings')),
          ]),
    }),
  ],
  schema: {
    types: schemaTypes,
    templates: (templates) => templates.filter((t) => !FIXED_TYPES.includes(t.schemaType)),
  },
  document: {
    actions: (actions, context) =>
      FIXED_TYPES.includes(context.schemaType)
        ? actions.filter((a) => !['unpublish', 'delete', 'duplicate'].includes(a.action ?? ''))
        : actions,
  },
})
