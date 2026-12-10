import {defineField, defineType} from 'sanity'

/** The four pages of the site. Links can only point at these. */
export const PAGES = [
  {title: 'Home', value: 'home'},
  {title: 'About Us', value: 'about'},
  {title: 'For Advisors', value: 'advisors'},
  {title: 'Contact', value: 'contact'},
]

/** A button or text link: a label, and where it goes. */
export const link = defineType({
  name: 'link',
  title: 'Link',
  type: 'object',
  fields: [
    defineField({name: 'label', title: 'Label', type: 'string', validation: (r) => r.required()}),
    defineField({
      name: 'page',
      title: 'Goes to',
      type: 'string',
      description: 'Leave empty to stay on the same page and jump to a section.',
      options: {list: PAGES},
    }),
    defineField({
      name: 'anchor',
      title: 'Jump to section (optional)',
      type: 'string',
      description: 'The "Jump name" of a section, for example: team',
    }),
  ],
  preview: {select: {title: 'label', page: 'page', anchor: 'anchor'},
    prepare: ({title, page, anchor}) => ({title, subtitle: [page, anchor && `#${anchor}`].filter(Boolean).join(' ')})},
})

/** Lets other links jump to this section. */
export const anchorField = defineField({
  name: 'anchor',
  title: 'Jump name (optional)',
  type: 'string',
  description: 'A short name with no spaces, for example: team. Links can jump to this section by using it.',
  validation: (r) => r.regex(/^[a-z0-9-]+$/, {name: 'lowercase letters, numbers and dashes'}),
})

export const headingField = (required = true) =>
  defineField({name: 'heading', title: 'Heading', type: 'string', validation: (r) => (required ? r.required() : r)})

export const ctaField = (title = 'Button') =>
  defineField({name: 'cta', title, type: 'link', validation: (r) => r.required()})

/** A list of team members picked from the Team list. */
export const membersField = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'array',
    of: [{type: 'reference', to: [{type: 'teamMember'}]}],
    validation: (r) => r.required().min(1),
  })

/** A list of short single lines. */
export const linesField = (name: string, title: string) =>
  defineField({name, title, type: 'array', of: [{type: 'string'}], validation: (r) => r.required().min(1)})

/** A list of paragraphs. */
export const paragraphsField = (name = 'paragraphs', title = 'Paragraphs') =>
  defineField({name, title, type: 'array', of: [{type: 'text', rows: 4}], validation: (r) => r.required().min(1)})
