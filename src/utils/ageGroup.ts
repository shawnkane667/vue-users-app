import type { AgeGroup } from '@/types/user'

export function getAgeGroup(age: number): AgeGroup {
  if (age < 18) return 'minor'
  if (age <= 30) return 'young'
  if (age <= 50) return 'adult'
  return 'senior'
}
