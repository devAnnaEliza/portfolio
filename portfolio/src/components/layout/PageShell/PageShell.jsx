import Navbar from '../Navbar/Navbar'

import './PageShell.css'

export default function PageShell({ children }) {
  return (
    <>
      <Navbar />

      <main>
        {children}
      </main>
    </>
  )
}