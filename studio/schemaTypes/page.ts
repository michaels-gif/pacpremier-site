import {defineField, defineType} from 'sanity'
import {sectionTypeNames} from './sections'

export const page = defineType({
  name: 'page',
  title: 'Page',
  type: 'document',
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'seo', title: 'Search and sharing'},
  ],
  fields: [
    defineField({
      name: 'name',
      title: 'Page',
      type: 'string',
      readOnly: true,
      group: 'content',
      description: 'The site has four fixed pages. This name is only used here in the Studio.',
    }),
    defineField({
      name: 'sections',
      title: 'Sections',
      type: 'array',
      group: 'content',
      description:
        'The page from top to bottom. Ribbons travel with their sections, so look at the page on a preview before publishing a new order.',
      of: sectionTypeNames.map((type) => ({type})),
      validation: (r) => r.required().min(1),
    }),
    defineField({
      name: 'seoTitle',
      title: 'Page title',
      type: 'string',
      group: 'seo',
      description: 'Shown in the browser tab and in search results. Include the full company name.',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'seoDescription',
      title: 'Description',
      type: 'text',
      rows: 3,
      group: 'seo',
      description: 'One or two sentences for search results and link previews. About 150 characters.',
      validation: (r) => r.max(200).warning('Search engines cut off long descriptions.'),
    }),
    defineField({
      name: 'shareImage',
      title: 'Share image (optional)',
      type: 'image',
      group: 'seo',
      description: 'Used instead of the default share image from Site settings.',
    }),
  ],
  preview: {select: {title: 'name', subtitle: 'seoTitle'}},
})
