import { defineType, defineField } from 'sanity'

export const progressType = defineType({
  name: 'progress',
  title: 'Progress',
  type: 'document',
  description: 'Learner progress records (written via API routes, not Studio)',
  fields: [
    defineField({
      name: 'userId',
      title: 'User ID',
      type: 'string',
      description: 'Clerk user ID',
      validation: (Rule) => Rule.required(),
      readOnly: true,
    }),
    defineField({
      name: 'completedLessons',
      title: 'Completed Lessons',
      type: 'array',
      description: 'References to lessons the user has completed',
      of: [{ type: 'reference', to: [{ type: 'lesson' }] }],
    }),
    defineField({
      name: 'resumePositions',
      title: 'Resume Positions',
      type: 'object',
      description: 'Map of lesson ID to last watched position (seconds)',
      fields: [
        {
          name: 'positions',
          title: 'Positions',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                { name: 'lessonId', type: 'string', title: 'Lesson ID' },
                { name: 'seconds', type: 'number', title: 'Position (seconds)' },
              ],
            },
          ],
        },
      ],
    }),
  ],
  preview: {
    select: {
      userId: 'userId',
      completedCount: 'completedLessons',
    },
    prepare({ userId, completedCount }) {
      return {
        title: `User: ${userId}`,
        subtitle: `${completedCount?.length || 0} lessons completed`,
      }
    },
  },
})
