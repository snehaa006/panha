import { useBodyClass } from '@/hooks/useBodyClass'
import type { Profile } from '@/lib/types'
import '@/profile/booking.css'
import './revamp.css'
import './profile.css'
import BuddyProfile from './components/profile/BuddyProfile'
import TherapistProfile from './components/profile/TherapistProfile'
import SiteHeader from './components/SiteHeader'

/** A buddy's or therapist's page in the painted design. Its words live in `src/profile/content.ts`. */
export default function ProfilePage({ profile }: { profile: Profile }) {
  useBodyClass('rv-body')
  const isTherapist = profile.role === 'therapist'
  return (
    <div className="rv rv-profile">
      <SiteHeader current={isTherapist ? 'Therapist' : 'Buddies'} />
      {isTherapist ? <TherapistProfile profile={profile} /> : <BuddyProfile profile={profile} />}
    </div>
  )
}
