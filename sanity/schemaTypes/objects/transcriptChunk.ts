import { defineType, defineField } from 'sanity'

export const transcriptChunkType = defineType({
  name: 'transcriptChunk',
  title: 'Transcript Chunk',
  type: 'object',
  fields: [
    defineField({
      name: 'startSeconds',
      title: 'Start Time (seconds)',
      type: 'number',
      validation: (Rule) => Rule.required().min(0),
    }),
    defineField({
      name: 'text',
      title: 'Text',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      startSeconds: 'startSeconds',
      text: 'text',
    },
    prepare({ startSeconds, text }) {
      const minutes = Math.floor(startSeconds / 60)
      const seconds = startSeconds % 60
      const timestamp = `${minutes}:${seconds.toString().padStart(2, '0')}`
      return {
        title: timestamp,
        subtitle: text.substring(0, 60) + (text.length > 60 ? '...' : ''),
      }
    },
  },
})
