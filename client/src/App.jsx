
import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [notes, setNotes] = useState([])
  const [newNote, setNewNote] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const loadNotes = async () => {
  try {
    const response = await axios.get('https://css2-xw1v.onrender.com/api/notes')
    console.log('NOTES:', response.data)
    setNotes(response.data)
  } catch (error) {
    setError('دریافت یادداشت‌ها ناموفق بود')
    console.error(error)
  }
}

useEffect(() => {
  loadNotes()
}, [])
const saveNote = async () => {
  if (!newNote.trim()) {
    setError('لطفاً متن یادداشت را وارد کن')
    return
  }

  try {
    setLoading(true)
    setError('')

    await axios.post('https://css2-xw1v.onrender.com/api/notes',  {
      content: newNote
    })

    setNewNote('')
await loadNotes()
  } catch (error) {
    setError('ذخیره یادداشت ناموفق بود')
    console.error(error)
  } finally {
    setLoading(false)
  }
}
  return (
    <main className="app" dir="rtl">
      <header>
        <h1>یادداشت‌های من</h1>
        <p>برنامه یادداشت‌برداری Fullstack</p>
      </header>

      <section>
        <h2>یادداشت جدید</h2>

        
        <textarea
          value={newNote}
          onChange={(event) => setNewNote(event.target.value)}
          placeholder="یادداشت خود را بنویسید..."
          rows="5"
        />

        <button
  type="button"
  onClick={saveNote}
  disabled={loading}
>
  {loading ? 'در حال ذخیره...' : 'ذخیره یادداشت'}
</button>
      </section>

      <section>
        <h2>یادداشت‌های ذخیره‌شده</h2>
{notes.length === 0 ? (
  <p>هنوز یادداشتی وجود ندارد.</p>
) : (
  notes.map((note) => (
    <article key={note.id}>
      <p>{note.content}</p>
      <small>{note.created_at}</small>
    </article>
  ))
)}
        
      </section>

      {error && <p>{error}</p>}
    </main>
  )
}

export default App
