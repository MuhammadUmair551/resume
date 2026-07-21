import Header from './components/Header'
import Profile from './components/Profile'
import Projects from './components/Projects'
import Education from './components/Education'
import Skills from './components/Skills'

export default function App() {
  return (
    <main className="resume-page" role="main">
      <Header />

      <div className="mt-[14px] grid grid-cols-[1fr_56mm] gap-[18px]">
        <div>
          <Profile />
          <Projects />
        </div>

        <aside>
          <Education />
          <Skills />
        </aside>
      </div>
    </main>
  )
}