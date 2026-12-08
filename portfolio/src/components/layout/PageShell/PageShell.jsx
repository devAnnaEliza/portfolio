import Navbar from '../Navbar/Navbar'

import './PageShell.css'

export default function PageShell({ children, isProjectsPage }) {
  return (
    <>
      <Navbar homePrefix={isProjectsPage ? "/" : ""} />

      <main className={isProjectsPage ? "page-texture" : "page-texture page-texture--home"}>
        {children}
      </main>
    </>
  )
}
