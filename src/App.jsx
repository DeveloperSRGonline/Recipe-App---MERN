import Navbar from './Components/Navbar'
import Footer from './pages/Footer'
import MainRoutes from './routes/MainRoutes'

const App = () => {
  return (
    <div className='app'>
      <Navbar />
      <MainRoutes />
    </div>
  )
}

export default App