
import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

const API = 'https://css2-xw1v.onrender.com/api'

function App() {
  const [notes, setNotes] = useState([])
  const [newNote, setNewNote] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // دریافت یادداشت‌ها
  const loadNotes = async () => {
    try {
      setError('')
      const response = await axios.get(`${API}/notes`)
      setNotes(response.data)
    } catch (error) {
      setError('دریافت یادداشت‌ها ناموفق بود')
      console.error(error)
    }
  }

  useEffect(() => {
    loadNotes()
  }, [])

  // ذخیره یادداشت
  const saveNote = async () => {
    const content = newNote.trim()

    if (!content) {
      setError('لطفاً متن یادداشت را وارد کن')
      return
    }

    try {
      setLoading(true)
      setError('')

      const response = await axios.post(`${API}/notes`, {
        content
      })

      // اگر سرور یادداشت کامل را برگرداند
      if (response.data.note) {
        setNotes(prev => [response.data.note, ...prev])
      } else {
        // سازگار با پاسخ فعلی بک‌اند
        await loadNotes()
      }

      setNewNote('')

    } catch (error) {
      setError('ذخیره یادداشت ناموفق بود')
      console.error('SAVE ERROR:', error.response || error.message)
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
