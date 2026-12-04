import { useState } from 'react'
import { Mail } from 'lucide-react'

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState('')

  function updateField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setSuccess('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!form.message.trim()) nextErrors.message = 'Please enter a message.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setSuccess('')
      return
    }

    setSuccess('Your form is valid and ready. This demo does not send data to a server.')
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <div className="content-page contact-page page-container">
      <header className="page-heading">
        <p className="eyebrow">Contact</p>
        <h1>Have a question?</h1>
        <p>Use the form below to prepare a message. It does not send information to a server.</p>
      </header>

      <section className="contact-layout" aria-label="Contact form">
        <aside className="contact-note">
          <span><Mail size={20} aria-hidden="true" /></span>
          <h2>Weather App</h2>
          <p>Feedback helps improve the clarity and usefulness of the application.</p>
        </aside>
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              value={form.name}
              onChange={updateField}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'name-error' : undefined}
            />
            {errors.name && <span id="name-error" className="field-error">{errors.name}</span>}
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={updateField}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
            {errors.email && <span id="email-error" className="field-error">{errors.email}</span>}
          </div>
          <div className="field">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              value={form.message}
              onChange={updateField}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'message-error' : undefined}
            />
            {errors.message && <span id="message-error" className="field-error">{errors.message}</span>}
          </div>
          {success && <p className="success-message" role="status">{success}</p>}
          <button className="submit-button" type="submit">Send message</button>
        </form>
      </section>
    </div>
  )
}

export default Contact
