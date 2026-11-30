import { type SchemaTypeDefinition } from 'sanity'

// Document types
import { courseType } from './course'
import { lessonType } from './lesson'
import { instructorType } from './instructor'
import { categoryType } from './category'
import { videoType } from './video'
import { contextType } from './context'
import { progressType } from './progress'

// Object types
import { moduleType } from './objects/module'
import { learningOutcomeType } from './objects/learningOutcome'
import { keyPointType } from './objects/keyPoint'
import { resourceType } from './objects/resource'
import { chapterType } from './objects/chapter'
import { transcriptChunkType } from './objects/transcriptChunk'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    // Document types
    courseType,
    lessonType,
    instructorType,
    categoryType,
    videoType,
    contextType,
    progressType,
    
    // Object types
    moduleType,
    learningOutcomeType,
    keyPointType,
    resourceType,
    chapterType,
    transcriptChunkType,
  ],
}
