import { lazy } from 'react'

// The pages that belong to the design alone. The inner pages are in `src/pages`.
export const HomeDesign = lazy(() => import('@/revamp/RevampPage'))
export const BuddiesDesign = lazy(() => import('@/revamp/BuddiesPage'))
export const TherapistsDesign = lazy(() => import('@/revamp/TherapistsPage'))
export const ProfileDesign = lazy(() => import('@/revamp/ProfilePage'))
