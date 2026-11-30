import { defineType, defineField } from 'sanity'

export const keyPointType = defineType({
  name: 'keyPoint',
  title: 'Key Point',
  type: 'object',
  fields: [
    defineField({
      name: 'point',
      title: 'Point',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'point',
    },
  },
})
