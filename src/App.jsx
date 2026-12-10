import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Intro from './screens/Intro.jsx'
import Question from './screens/Question.jsx'
import Yay from './screens/Yay.jsx'
import Moon from './screens/Moon.jsx'
import DemoMenu from './components/DemoMenu.jsx'

export default function App() {
  const location = useLocation()
  return (
    <>
      <div className="screen" key={location.pathname}>
        <Routes>
          <Route path="/" element={<Intro />} />
          <Route path="/question" element={<Question />} />
          <Route path="/yay" element={<Yay />} />
          <Route path="/moon" element={<Moon />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <DemoMenu />
    </>
  )
}
