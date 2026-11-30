import { defineType, defineField } from 'sanity'

export const contextType = defineType({
  name: 'context',
  title: 'Agent Context',
  type: 'document',
  description: 'Search configuration for the Sanity Context MCP agent',
  fields: [
    defineField({
      name: 'contentScope',
      title: 'Content Scope',
      type: 'text',
      rows: 5,
      description: 'Filter that limits visible types to content ones',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'instructions',
      title: 'Instructions',
      type: 'text',
      rows: 10,
      description: 'Query guidance for the search agent',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Search Agent Configuration',
      }
    },
  },
})
