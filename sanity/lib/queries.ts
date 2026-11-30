import { groq } from 'next-sanity'

// Course queries
export const coursesQuery = groq`*[_type == "course"] | order(_createdAt desc) {
  _id,
  title,
  slug,
  summary,
  coverImage,
  level,
  price,
  popular,
  studentCount,
  "instructor": instructor->{ name, slug, photo, expertise },
  "category": category->{ title, slug },
  "moduleCount": count(modules)
}`

export const courseBySlugQuery = groq`*[_type == "course" && slug.current == $slug][0] {
  _id,
  title,
  slug,
  summary,
  coverImage,
  level,
  price,
  popular,
  studentCount,
  learningOutcomes,
  "instructor": instructor->{ name, slug, photo, expertise, bio },
  "category": category->{ title, slug, description },
  modules[] {
    title,
    summary,
    "lessons": lessons[]->{ 
      _id,
      title, 
      slug, 
      duration, 
      freePreview,
      poster
    }
  }
}`

// Lesson queries
export const lessonBySlugQuery = groq`*[_type == "lesson" && slug.current == $slug][0] {
  _id,
  title,
  slug,
  videoUrl,
  poster,
  duration,
  freePreview,
  studentCount,
  notes,
  keyPoints,
  proTip,
  resources
}`

export const lessonsByCourseQuery = groq`*[_type == "course" && _id == $courseId][0] {
  modules[] {
    "lessons": lessons[]->{ _id, title, slug, duration, poster }
  }
}.modules[].lessons[]`

// Instructor queries
export const instructorsQuery = groq`*[_type == "instructor"] | order(name asc) {
  _id,
  name,
  slug,
  photo,
  expertise
}`

export const instructorBySlugQuery = groq`*[_type == "instructor" && slug.current == $slug][0] {
  _id,
  name,
  slug,
  photo,
  expertise,
  bio,
  "courses": *[_type == "course" && instructor._ref == ^._id] {
    _id,
    title,
    slug,
    summary,
    coverImage,
    level,
    studentCount
  }
}`

// Category queries
export const categoriesQuery = groq`*[_type == "category"] | order(title asc) {
  _id,
  title,
  slug,
  description
}`

export const categoryBySlugQuery = groq`*[_type == "category" && slug.current == $slug][0] {
  _id,
  title,
  slug,
  description,
  "courses": *[_type == "course" && category._ref == ^._id] {
    _id,
    title,
    slug,
    summary,
    coverImage,
    level,
    studentCount
  }
}`

// Video queries (for ingestion and search)
export const videoByUrlQuery = groq`*[_type == "video" && url == $url][0] {
  _id,
  url,
  chapters,
  chunks
}`

// Progress queries
export const progressByUserIdQuery = groq`*[_type == "progress" && userId == $userId][0] {
  _id,
  userId,
  completedLessons[]->{ _id, slug },
  resumePositions
}`
