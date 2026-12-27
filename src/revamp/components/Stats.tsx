import { stats } from '@/shared/content'
import Figure from '@/shared/Figure'

export default function Stats() {
  return (
    <dl className="rv-wrap rv-stats">
      {stats.map((stat) => (
        <div key={stat.label}>
          <dt>{stat.label}</dt>
          <Figure value={stat.value} />
        </div>
      ))}
    </dl>
  )
}
