import type { Lesson, LevelId, LevelInfo } from '../types';
import { BEGINNER_LESSONS } from './lessonsBeginner';
import { INTERMEDIATE_LESSONS } from './lessonsIntermediate';
import { ADVANCED_LESSONS } from './lessonsAdvanced';

export const LEVELS: LevelInfo[] = [
  {
    id: 'beginner',
    label: '初級',
    subtitle: '全員必須・長く使える土台',
    lessonIds: [1, 2, 3, 4, 5, 6, 7],
  },
  {
    id: 'intermediate',
    label: '中級',
    subtitle: '安全に使いこなし、公開する',
    lessonIds: [8, 9, 10, 11, 12, 13, 14, 15],
  },
  {
    id: 'advanced',
    label: '上級',
    subtitle: '仕組みに任せる・発展',
    lessonIds: [16, 17, 18, 19, 20],
  },
];

export const ALL_LESSONS: Lesson[] = [
  ...BEGINNER_LESSONS,
  ...INTERMEDIATE_LESSONS,
  ...ADVANCED_LESSONS,
];

export const TOTAL_LESSONS = ALL_LESSONS.length;

export function getLessonById(id: number): Lesson | undefined {
  return ALL_LESSONS.find((lesson) => lesson.id === id);
}

export function getLevelInfo(levelId: LevelId): LevelInfo {
  return LEVELS.find((l) => l.id === levelId) ?? LEVELS[0];
}
