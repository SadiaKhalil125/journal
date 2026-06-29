function GalleryPage() {
  return (
    <section className="page-stack">
      <div className="card gallery-card">
        <div className="card-header">
          <h3>Gallery</h3>
          <span>Routing</span>
        </div>
        <div className="gallery-grid">
          <div className="gallery-item">React vibe</div>
          <div className="gallery-item alt">State flow</div>
          <div className="gallery-item">Memoization</div>
          <div className="gallery-item alt">Side effects</div>
        </div>
      </div>
    </section>
  )
}

export default GalleryPage
