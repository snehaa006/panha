import { lazy } from 'react'

// The redesigned pages. Everything else renders inside `RootLayout`.
export const HomeDesign = lazy(() => import('@/revamp/RevampPage'))
export const ProfileDesign = lazy(() => import('@/revamp/ProfilePage'))
