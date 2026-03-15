
import { Suspense } from 'react';
import './App.css'
import Countries from './components/Countries/countries'

function App() {

  const countriesPromise = fetch("https://openapi.programming-hero.com/api/all")
  .then(res => res.json());

  return (
    <>
      <Suspense fallback={<h3>Countries Loading....</h3>}>
        <Countries countriesPromise={countriesPromise}></Countries>
      </Suspense>
    </>
  )
}

export default App
