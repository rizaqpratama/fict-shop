import { Suspense } from 'react'
import { ShopPage } from '../../views/Shop'

export default function Page() {
  return (
    <Suspense fallback={<p className="band">Loading the shop…</p>}>
      <ShopPage />
    </Suspense>
  )
}
