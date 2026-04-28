
import { Suspense } from 'react'
import './App.css'
import Countrieses from './Countrieses'

function App() {
  const Countries = fetch('https://openapi.programming-hero.com/api/all')
  .then(res => res.json())



  return (
    <>
     <Suspense fallback={<div className='text-center'>Loading...</div>}>
     <Countrieses Countries={Countries}></Countrieses>
     </Suspense>
    </>
  )
}

export default App
