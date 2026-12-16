import {defineArrayMember, defineField, defineType} from 'sanity'
import {anchorField, ctaField, headingField, linesField, membersField, paragraphsField} from './shared'

/*
  The approved section types. Each one matches a component in the website code
  (src/components). Editors choose from this list; a new design becomes a new
  entry here plus a new component.
*/

const req = (r: any) => r.required()
const str = (name: string, title: string, required = true) =>
  defineField({name, title, type: 'string', validation: (r) => (required ? r.required() : r)})
const txt = (name: string, title: string, rows = 3, required = true) =>
  defineField({name, title, type: 'text', rows, validation: (r) => (required ? r.required() : r)})

/** A row with a title and a text. */
const titleText = (itemTitle: string) =>
  defineArrayMember({
    type: 'object',
    title: itemTitle,
    fields: [str('title', 'Title'), txt('text', 'Text')],
    preview: {select: {title: 'title', subtitle: 'text'}},
  })

/** A paragraph that can start with a bold lead-in. */
const leadText = (itemTitle: string) =>
  defineArrayMember({
    type: 'object',
    title: itemTitle,
    fields: [str('lead', 'Bold lead-in (optional)', false), txt('text', 'Text', 4)],
    preview: {select: {title: 'text', subtitle: 'lead'}},
  })

const section = (
  name: string,
  title: string,
  fields: ReturnType<typeof defineField>[],
  previewField: string = 'heading',
) =>
  defineType({
    name,
    title,
    type: 'object',
    fields,
    preview: {
      select: {text: previewField},
      prepare: ({text}) => ({title: typeof text === 'string' && text ? text : title, subtitle: title}),
    },
  })

export const sections = [
  section(
    'hero',
    'Hero (top of page)',
    [
      str('title', 'Headline'),
      txt('sub', 'Intro line'),
      defineField({name: 'primary', title: 'Button', type: 'link', validation: req}),
      defineField({name: 'link', title: 'Text link (optional)', type: 'link'}),
      defineField({
        name: 'layout',
        title: 'Layout',
        type: 'string',
        options: {
          list: [
            {title: 'Standard', value: 'standard'},
            {title: 'About Us (photo on the right)', value: 'about'},
            {title: 'Photo on the right (jump links from the next section sit under the buttons)', value: 'photo'},
          ],
          layout: 'radio',
        },
        initialValue: 'standard',
      }),
      defineField({name: 'showRing', title: 'Show the 3D ring', type: 'boolean', initialValue: true}),
    ],
    'title',
  ),

  section('proofStrip', 'Proof strip (big number)', [
    str('num', 'Big number'),
    txt('label', 'Label under the number', 2),
    headingField(),
    str('highlight', 'Part of the heading shown in green (optional)', false),
    txt('text', 'Text'),
  ]),

  section(
    'stake',
    'Green statement',
    [
      defineField({
        name: 'lines',
        title: 'Lines',
        type: 'array',
        validation: (r) => r.required().min(1),
        of: [
          defineArrayMember({
            type: 'object',
            title: 'Line',
            fields: [str('text', 'Text'), defineField({name: 'bold', title: 'Bold', type: 'boolean', initialValue: false})],
            preview: {select: {title: 'text'}},
          }),
        ],
      }),
      defineField({name: 'wrap', title: 'Let long lines wrap', type: 'boolean', initialValue: false}),
    ],
    'lines.0.text',
  ),

  section(
    'twoWays',
    'Two problems, one answer',
    [
      str('title', 'Heading'),
      defineField({name: 'items', title: 'Problems', type: 'array', of: [titleText('Problem')], validation: (r) => r.required().length(2)}),
      str('answerLabel', 'Answer label'),
      txt('answer', 'Answer', 2),
    ],
    'title',
  ),

  section('photoStatement', 'Photo with a large statement', [linesField('lines', 'Lines')], 'lines.0'),

  section('teamStrip', 'Team row', [headingField(), ctaField(), membersField('members', 'Team members')]),

  section('band', 'Green band with a running line', [headingField(), linesField('items', 'Items')]),

  section('stand', 'Where we stand', [headingField(), str('lead', 'Bold lead-in'), txt('text', 'Text')]),

  section('cardGrid', 'Cards', [
    headingField(false),
    defineField({
      name: 'layout',
      title: 'Layout',
      type: 'string',
      options: {
        list: [
          {title: 'Three across', value: 'three'},
          {title: 'Three across, with heading and notes', value: 'fit'},
          {title: 'Two across (values)', value: 'values'},
        ],
        layout: 'radio',
      },
      initialValue: 'three',
    }),
    anchorField,
    defineField({name: 'cards', title: 'Cards', type: 'array', of: [titleText('Card')], validation: (r) => r.required().min(1)}),
    defineField({name: 'notes', title: 'Notes under the cards (optional)', type: 'array', of: [leadText('Note')]}),
  ], 'cards.0.title'),

  section('review360', 'The 360 Review', [
    headingField(),
    linesField('pains', 'Pain points'),
    txt('solution', 'The offer'),
    ctaField(),
  ]),

  section('advisorsTeaser', 'For advisors (teaser)', [
    headingField(),
    txt('kicker', 'Intro line', 2),
    str('subheading', 'Subheading'),
    paragraphsField(),
    ctaField(),
  ]),

  section('faq', 'Questions and answers', [
    headingField(),
    defineField({name: 'wide', title: 'Wider answers', type: 'boolean', initialValue: false}),
    defineField({
      name: 'items',
      title: 'Questions',
      type: 'array',
      validation: (r) => r.required().min(1),
      of: [
        defineArrayMember({
          type: 'object',
          title: 'Question',
          fields: [str('q', 'Question'), txt('a', 'Answer', 4, false)],
          preview: {select: {title: 'q', subtitle: 'a'}},
        }),
      ],
    }),
  ]),

  section('contactBanner', 'Photo banner with the contact form', [headingField(), str('buttonLabel', 'Form button label')]),

  section(
    'onPageLinks',
    'Intro with jump links',
    [
      txt('text', 'Text', 2),
      defineField({name: 'links', title: 'Links', type: 'array', of: [{type: 'link'}], validation: (r) => r.required().min(1)}),
    ],
    'text',
  ),

  section('textSection', 'Heading and paragraphs', [
    headingField(),
    defineField({name: 'paragraphs', title: 'Paragraphs', type: 'array', of: [leadText('Paragraph')], validation: (r) => r.required().min(1)}),
  ]),

  section('whenList', 'Checklist', [
    headingField(),
    anchorField,
    linesField('items', 'Items'),
    defineField({name: 'cta', title: 'Button under the list (optional)', type: 'link'}),
  ]),

  section('steps', 'Numbered steps', [
    headingField(),
    anchorField,
    defineField({name: 'steps', title: 'Steps', type: 'array', of: [titleText('Step')], validation: (r) => r.required().min(1)}),
  ]),

  section('countList', 'What you can count on', [
    headingField(),
    defineField({
      name: 'rows',
      title: 'Rows',
      type: 'array',
      validation: (r) => r.required().min(1),
      of: [
        defineArrayMember({
          type: 'object',
          title: 'Row',
          fields: [str('big', 'Big green figure'), str('lead', 'Bold lead-in (optional)', false), txt('text', 'Text')],
          preview: {select: {title: 'big', subtitle: 'text'}},
        }),
      ],
    }),
  ]),

  section('advisorTrio', 'Advisors with one line each', [headingField(), membersField('members', 'Advisors'), ctaField()]),

  section('closePhoto', 'Closing photo banner', [
    headingField(),
    txt('text', 'Text', 2),
    defineField({name: 'showContact', title: 'Show the phone and email line', type: 'boolean', initialValue: false}),
    ctaField(),
    defineField({
      name: 'photo',
      title: 'Background photo',
      type: 'string',
      options: {list: [{title: 'Apartments', value: 'apts'}, {title: 'Coast', value: 'coast'}], layout: 'radio'},
      initialValue: 'apts',
    }),
  ]),

  section('story', 'Story (heading left, paragraphs right)', [headingField(), paragraphsField()]),

  section('leaders', 'Team with full bios', [
    headingField(),
    txt('sub', 'Intro line', 2),
    anchorField,
    membersField('leaders', 'Leaders (with bios)'),
    str('moreHeading', 'Heading for the rest of the team'),
    membersField('more', 'More team members'),
  ]),

  section(
    'contactMain',
    'Contact page (details and form)',
    [
      str('title', 'Headline'),
      str('sub', 'Intro line'),
      membersField('faces', 'Faces shown next to the response line'),
      txt('response', 'Response line', 2),
      str('advisorsHeading', 'Advisors note: heading'),
      txt('advisorsText', 'Advisors note: text', 2),
      str('advisorsLink', 'Advisors note: link label'),
      str('buttonLabel', 'Form button label'),
    ],
    'title',
  ),
]

export const sectionTypeNames = sections.map((s) => s.name)
