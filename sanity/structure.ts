import type {StructureResolver} from 'sanity/structure'

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Content')
        .child(
          S.list()
            .title('Content')
            .items([
              S.documentTypeListItem('course').title('Courses'),
              S.documentTypeListItem('lesson').title('Lessons'),
              S.documentTypeListItem('instructor').title('Instructors'),
              S.documentTypeListItem('category').title('Categories'),
            ])
        ),
      S.divider(),
      S.listItem()
        .title('System')
        .child(
          S.list()
            .title('System')
            .items([
              S.documentTypeListItem('video').title('Videos'),
              S.documentTypeListItem('context').title('Agent Context'),
              S.documentTypeListItem('progress').title('Progress Records'),
            ])
        ),
    ])
