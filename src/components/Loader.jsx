function Loader() {
  return (
    <div className="loader" role="status" aria-live="polite">
      <span className="loader-ring" aria-hidden="true" />
      <p>Loading current weather...</p>
    </div>
  )
}

export default Loader
