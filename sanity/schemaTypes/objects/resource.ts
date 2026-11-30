import { defineType, defineField } from 'sanity'

export const resourceType = defineType({
  name: 'resource',
  title: 'Resource',
  type: 'object',
  fields: [
    defineField({
      name: 'type',
      title: 'Type',
      type: 'string',
      options: {
        list: [
          { title: 'Documentation', value: 'documentation' },
          { title: 'Article', value: 'article' },
          { title: 'Video', value: 'video' },
          { title: 'Repository', value: 'repository' },
          { title: 'Tool', value: 'tool' },
          { title: 'Other', value: 'other' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'url',
      title: 'URL',
      type: 'url',
      validation: (Rule) => Rule.required().uri({ scheme: ['http', 'https'] }),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'type',
      url: 'url',
    },
    prepare({ title, subtitle, url }) {
      return {
        title,
        subtitle: `${subtitle} — ${url}`,
      }
    },
  },
})
