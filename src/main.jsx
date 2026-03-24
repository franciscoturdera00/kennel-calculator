import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import KennelCalculator from './kennel-calculator'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <KennelCalculator />
  </StrictMode>,
)
