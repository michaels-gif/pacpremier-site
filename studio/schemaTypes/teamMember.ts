import {defineField, defineType} from 'sanity'

export const teamMember = defineType({
  name: 'teamMember',
  title: 'Team member',
  type: 'document',
  fields: [
    defineField({name: 'name', title: 'Name', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'title', title: 'Job title', type: 'string', validation: (r) => r.required()}),
    defineField({
      name: 'photo',
      title: 'Photo',
      type: 'image',
      description: 'A square photo, at least 512 by 512 pixels.',
      options: {hotspot: true},
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'short',
      title: 'One-line description',
      type: 'text',
      rows: 2,
      description: 'Shown on the For Advisors page.',
    }),
    defineField({name: 'bio', title: 'Full bio', type: 'text', rows: 6, description: 'Shown on the About Us page.'}),
  ],
  preview: {select: {title: 'name', subtitle: 'title', media: 'photo'}},
})
