import './Sidebar.css'

export default function Sidebar() {
  return (
    <aside className="sidebar" aria-label="Identidade editorial">
      <div className="sidebar__top">
        <a className="sidebar__brand" href="#hero">
          AE.
        </a>

        <div className="sidebar__line" />

        <div className="sidebar__volume">
          <span className="sidebar__dot" />
          <span>vol. 01</span>
        </div>
      </div>

      <div className="sidebar__middle">
        <span>
          developer · designer · systems thinker
        </span>
      </div>

      <div className="sidebar__bottom">
        <div className="sidebar__signal">
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
    </aside>
  )
}