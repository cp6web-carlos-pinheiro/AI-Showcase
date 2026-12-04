import { Clock } from '@/exercises/components/clock'
import { PhraseOfDay } from '@/exercises/components/prase-of-day'
import { CustomerOverview } from '@/features/customers'

export function App() {
  return (
    <main className="mx-auto w-full max-w-screen-2xl px-4 py-10 sm:px-6 lg:px-8">
      {/* <CustomerOverview /> */}
      {/*<PhraseOfDay /> */}
      <Clock />
    </main>
  )
}
