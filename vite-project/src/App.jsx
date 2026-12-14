import { useEffect, useState } from 'react'

import {
  getDestinatii,
  postDestinatie,
  patchVizitat,
} from './api/destinatii.js'

import {
  getNevizitate,
  totalZile,
} from './utils/destinatii.js'

import ListaDestinatii from './components/ListaDestinatii.jsx'
import FormularDestinatie from './components/FormularDestinatie.jsx'
import Rezumat from './components/Rezumat.jsx'
import Cautare from './components/Cautare.jsx'
import PanouStatistici from './components/PanouStatistici.jsx'

import './App.css'

export default function App() {
  const [destinatii, setDestinatii] = useState([])
  const [incarcare, setIncarcare] = useState(true)
  const [eroare, setEroare] = useState(null)
  const [seTrimite, setSeTrimite] = useState(false)
  const [cautare, setCautare] = useState('')

  useEffect(() => {
    async function incarcaDestinatii() {
      try {
        const date = await getDestinatii()
        setDestinatii(date)
        setEroare(null)
      } catch (error) {
        setEroare(error.message)
      } finally {
        setIncarcare(false)
      }
    }

    incarcaDestinatii()
  }, [])

  async function handleToggle(id) {
    const destinatie = destinatii.find((d) => d.id === id)

    if (!destinatie) return

    try {
      const salvata = await patchVizitat(id, !destinatie.vizitat)

      setDestinatii((curent) =>
        curent.map((d) => (d.id === id ? salvata : d))
      )
    } catch (error) {
      setEroare(error.message)
    }
  }

  async function handleAdd(destinatie) {
    setSeTrimite(true)

    try {
      const salvata = await postDestinatie(destinatie)

      setDestinatii((curent) => [...curent, salvata])
      setEroare(null)

      return true
    } catch (error) {
      setEroare(error.message)
      return false
    } finally {
      setSeTrimite(false)
    }
  }

  if (incarcare) {
    return (
      <main>
        <h1>City Explorer</h1>
        <PanouStatistici />
        <p className="stare">Se încarcă destinațiile...</p>
      </main>
    )
  }

  if (eroare && destinatii.length === 0) {
    return (
      <main>
        <h1>City Explorer</h1>
        <PanouStatistici />
        <p className="stare eroare">
          A apărut o eroare: {eroare}
        </p>
      </main>
    )
  }

  const nevizitate = getNevizitate(destinatii)

  const text = cautare.trim().toLowerCase()

  const afisate = destinatii.filter(
    (d) =>
      d.oras.toLowerCase().includes(text) ||
      d.tara.toLowerCase().includes(text)
  )

  return (
    <main>
      <h1>City Explorer</h1>

      <PanouStatistici />

      {eroare && (
        <p className="stare eroare">
          A apărut o eroare: {eroare}
        </p>
      )}

      <Rezumat
        total={destinatii.length}
        nevizitate={nevizitate.length}
        zile={totalZile(nevizitate)}
      />

      <FormularDestinatie
        onAdd={handleAdd}
        seTrimite={seTrimite}
      />

      <Cautare
        valoare={cautare}
        onChange={setCautare}
      />

      {afisate.length === 0 ? (
        destinatii.length === 0 ? (
          <p className="gol">
            Nu există destinații. Adaugă prima destinație folosind formularul.
          </p>
        ) : (
          <p className="gol">
            Niciun rezultat pentru „{cautare}”.
          </p>
        )
      ) : (
        <ListaDestinatii
          destinatii={afisate}
          onToggle={handleToggle}
        />
      )}
    </main>
  )
}