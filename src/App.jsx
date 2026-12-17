import MiBoton from './components/ui/MiBoton'

function App() {
  return (
    <div className="App">
      <h1 className="font-bold text-xl m-2">Mi Aplicación</h1>
      <MiBoton variant='error' size='xl'></MiBoton>
      <MiBoton variant='warning' size='s'></MiBoton>
    </div>
  )
}

export default App
