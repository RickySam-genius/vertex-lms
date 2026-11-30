import { defineType, defineField } from 'sanity'

export const chapterType = defineType({
  name: 'chapter',
  title: 'Chapter',
  type: 'object',
  fields: [
    defineField({
      name: 'startSeconds',
      title: 'Start Time (seconds)',
      type: 'number',
      validation: (Rule) => Rule.required().min(0),
    }),
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      startSeconds: 'startSeconds',
      label: 'label',
    },
    prepare({ startSeconds, label }) {
      const minutes = Math.floor(startSeconds / 60)
      const seconds = startSeconds % 60
      const timestamp = `${minutes}:${seconds.toString().padStart(2, '0')}`
      return {
        title: label,
        subtitle: timestamp,
      }
    },
  },
})
