import Alerta from './components/ui/Alerta'
import MiBoton from './components/ui/MiBoton'
import { useState } from 'react'

function App() {
  const [mostrarAlerta, setMostrarAlerta] = useState(false);

  const lanzarAlerta = () => {
    setMostrarAlerta(true);
    setTimeout(() => setMostrarAlerta(false), 3000);
  };

  return (
    <div className="App">
      <h1 className="font-bold text-nl m-20">Mi Aplicación</h1>
      <div className="flex flex-col gap-4 m-4">
        <MiBoton onClick={() => {alert("Descarga completada."); }} variant='success' size='xl'>Descarga completada.</MiBoton>
        <MiBoton onClick={() => {alert("El PDF está limpio."); }} variant='warning' size='m'>El PDF está limpio.</MiBoton>
        <MiBoton onClick={() => {alert("El archivo ha sido eliminado."); }} variant='error' size='xs'>El archivo ha sido eliminado.</MiBoton>
        <MiBoton onClick={lanzarAlerta} variant='success' size='xl'>Descarga PDF.</MiBoton>
        {mostrarAlerta && <Alerta variant='success' titulo='success' icon='success'></Alerta>}
      </div>
    </div>
  )
}

export default App

