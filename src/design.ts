import { lazy } from 'react'

// The redesigned pages. Everything else renders inside `RootLayout`.
export const HomeDesign = lazy(() => import('@/revamp/RevampPage'))
export const BuddiesDesign = lazy(() => import('@/revamp/BuddiesPage'))
export const TherapistsDesign = lazy(() => import('@/revamp/TherapistsPage'))
export const ProfileDesign = lazy(() => import('@/revamp/ProfilePage'))
