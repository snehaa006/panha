import AppRiver from './components/AppRiver'
import Benefits from './components/Benefits'
import Buddies from './components/Buddies'
import Contact from './components/Contact'
import Hero from './components/Hero'
import Press from './components/Press'
import Reviews from './components/Reviews'
import Services from './components/Services'
import Shell from './components/Shell'
import Stats from './components/Stats'
import Stories from './components/Stories'

export default function RevampPage() {
  return (
    <Shell>
      <Hero />
      <Stats />
      <Stories />
      <Buddies />
      <Press />
      <Services />
      <Benefits />
      <Reviews />
      <AppRiver />
      <Contact />
    </Shell>
  )
}
