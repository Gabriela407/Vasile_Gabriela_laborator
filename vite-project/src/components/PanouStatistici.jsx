import { useEffect, useState } from 'react'
import { getStatistici } from '../api/statistici'

export default function PanouStatistici() {
  const [prag, setPrag] = useState('3')
  const [tara, setTara] = useState('')
  const [rezultat, setRezultat] = useState(null)
  const [incarcare, setIncarcare] = useState(true)
  const [eroare, setEroare] = useState(null)

  useEffect(() => {
    let anulat = false

    async function incarca() {
      try {
        const date = await getStatistici(Number(prag), tara.trim())
        if (!anulat) {
          setRezultat(date)
          setEroare(null)
        }
      } catch (err) {
        if (!anulat) setEroare(err.message)
      } finally {
        if (!anulat) setIncarcare(false)
      }
    }

    incarca()
    return () => {
      anulat = true
    }
  }, [prag, tara])

  if (incarcare) {
    return <p className="stare">Se încarcă statisticile...</p>
  }

  if (eroare) {
    return <p className="stare eroare">Statistici indisponibile: {eroare}</p>
  }

  return (
    <section className="panou">
      <h2>Statistici</h2>
      <label>
        Cel puțin{' '}
        <input
          type="number"
          value={prag}
          onChange={(e) => setPrag(e.target.value)}
        />{' '}
        zile
      </label>{' '}
      <label>
        Țara{' '}
        <input
          type="text"
          value={tara}
          placeholder="toate"
          onChange={(e) => setTara(e.target.value)}
        />
      </label>

      {rezultat.destinatii === 0 && (
        <p className="gol">Nicio destinație cu cel puțin {prag} zile.</p>
      )}

      {rezultat.destinatii > 0 && (
        <ul>
          <li>Destinații: {rezultat.destinatii}</li>
          <li>Total zile: {rezultat.zile}</li>
          <li>Media: {rezultat.medie} zile</li>
        </ul>
      )}
    </section>
  )
}