import {defineField, defineType} from 'sanity'

const ERIK = 'COMPLIANCE TEXT. Do not change, reword or remove this without Erik’s approval.'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  groups: [
    {name: 'company', title: 'Company', default: true},
    {name: 'compliance', title: 'Compliance'},
    {name: 'labels', title: 'Menu and labels'},
    {name: 'form', title: 'Contact form'},
    {name: 'sharing', title: 'Sharing'},
  ],
  fields: [
    defineField({name: 'name', title: 'Company name', type: 'string', group: 'company', validation: (r) => r.required()}),
    defineField({name: 'tagline', title: 'Tagline (footer)', type: 'string', group: 'company', validation: (r) => r.required()}),
    defineField({name: 'phone', title: 'Phone', type: 'string', group: 'company', validation: (r) => r.required()}),
    defineField({name: 'email', title: 'Email', type: 'string', group: 'company', validation: (r) => r.required().email()}),
    defineField({
      name: 'addressLines',
      title: 'Mailing address',
      description: 'One entry per line of the address.',
      type: 'array',
      of: [{type: 'string'}],
      group: 'company',
      validation: (r) => r.required().min(1),
    }),

    defineField({name: 'copyright', title: 'Copyright line', type: 'string', group: 'compliance', description: ERIK, validation: (r) => r.required()}),
    defineField({name: 'license', title: 'License number', type: 'string', group: 'compliance', description: ERIK, validation: (r) => r.required()}),
    defineField({name: 'disclaimer', title: 'Footer disclaimer', type: 'text', rows: 5, group: 'compliance', description: ERIK, validation: (r) => r.required()}),

    defineField({
      name: 'labels',
      title: 'Menu and labels',
      type: 'object',
      group: 'labels',
      options: {columns: 2},
      fields: [
        defineField({name: 'home', title: 'Home', type: 'string', validation: (r) => r.required()}),
        defineField({name: 'about', title: 'About Us', type: 'string', validation: (r) => r.required()}),
        defineField({name: 'advisors', title: 'For Advisors', type: 'string', validation: (r) => r.required()}),
        defineField({name: 'contact', title: 'Contact', type: 'string', validation: (r) => r.required()}),
        defineField({name: 'headerButton', title: 'Header button', type: 'string', validation: (r) => r.required()}),
        defineField({name: 'footerPages', title: 'Footer heading: pages', type: 'string', validation: (r) => r.required()}),
        defineField({name: 'footerContact', title: 'Footer heading: contact', type: 'string', validation: (r) => r.required()}),
        defineField({name: 'privacy', title: 'Privacy policy link', type: 'string', validation: (r) => r.required()}),
        defineField({name: 'phone', title: 'Label: phone', type: 'string', validation: (r) => r.required()}),
        defineField({name: 'email', title: 'Label: email', type: 'string', validation: (r) => r.required()}),
        defineField({name: 'address', title: 'Label: mailing address', type: 'string', validation: (r) => r.required()}),
      ],
    }),

    defineField({
      name: 'form',
      title: 'Contact form',
      type: 'object',
      group: 'form',
      description: 'The wording of the form fields. The form is shared by the Home and Contact pages.',
      fields: [
        defineField({name: 'name', title: 'Name field', type: 'string', validation: (r) => r.required()}),
        defineField({name: 'email', title: 'Email field', type: 'string', validation: (r) => r.required()}),
        defineField({name: 'phone', title: 'Phone field', type: 'string', validation: (r) => r.required()}),
        defineField({name: 'introducedBy', title: '"Who introduced you" field', type: 'string', validation: (r) => r.required()}),
        defineField({name: 'optional', title: 'Word for "optional"', type: 'string', validation: (r) => r.required()}),
        defineField({name: 'message', title: 'Message field', type: 'string', validation: (r) => r.required()}),
        defineField({name: 'messageHint', title: 'Message example text', type: 'string'}),
      ],
    }),

    defineField({
      name: 'shareImage',
      title: 'Default share image',
      type: 'image',
      group: 'sharing',
      description: 'Shown when a link to the site is shared in email or on LinkedIn. 1200 by 630 pixels works best.',
    }),
  ],
  preview: {prepare: () => ({title: 'Site settings'})},
})
