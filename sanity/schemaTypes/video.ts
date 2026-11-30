import { defineType, defineField } from 'sanity'

export const videoType = defineType({
  name: 'video',
  title: 'Video',
  type: 'document',
  description: 'Video documents hold transcripts and chapters for search. Created by ingestion pipeline.',
  fields: [
    defineField({
      name: 'id',
      title: 'ID',
      type: 'string',
      description: 'Derived from video URL, used as document ID',
      validation: (Rule) => Rule.required(),
      readOnly: true,
    }),
    defineField({
      name: 'url',
      title: 'URL',
      type: 'url',
      description: 'Original video URL',
      validation: (Rule) => Rule.required().uri({ scheme: ['http', 'https'] }),
    }),
    defineField({
      name: 'chapters',
      title: 'Chapters',
      type: 'array',
      description: 'Table of contents with timestamps',
      of: [{ type: 'chapter' }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'chunks',
      title: 'Transcript Chunks',
      type: 'array',
      description: 'Transcript split into timestamped pieces',
      of: [{ type: 'transcriptChunk' }],
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      url: 'url',
      chapterCount: 'chapters',
      chunkCount: 'chunks',
    },
    prepare({ url, chapterCount, chunkCount }) {
      return {
        title: url,
        subtitle: `${chapterCount?.length || 0} chapters, ${chunkCount?.length || 0} chunks`,
      }
    },
  },
})
