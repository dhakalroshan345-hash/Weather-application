import { TriangleAlert } from 'lucide-react'

function ErrorMessage({ message }) {
  return (
    <div className="error-message" role="alert">
      <TriangleAlert size={20} aria-hidden="true" />
      <p>{message}</p>
    </div>
  )
}

export default ErrorMessage
