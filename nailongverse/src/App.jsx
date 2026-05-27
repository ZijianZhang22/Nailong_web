import { BrowserRouter, Routes, Route } from "react-router-dom"
import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import Home from "./pages/Home.jsx"
import KobePage from "./pages/KobePage.jsx"
import CategoryTabs from "./components/CategoryTabs.jsx"
import ImageGallery from "./components/ImageGallery.jsx"
import ImageModal from "./components/ImageModal.jsx"
import ThreeDGallery from "./components/ThreeDGallery.jsx"
import { images, categories } from "./data/images.js"

function HeroGif() {
  return (
    <section className="hero-section">
      <div className="hero-glow one"></div>
      <div className="hero-glow two"></div>

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 36 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      >
        <p className="eyebrow">抽象画廊</p>
        <h1>奶龙</h1>
        <p className="hero-subtitle">有没有懂的.</p>

        <div className="hero-actions">
          <a className="primary-button" href="#gallery">
            Explore Gallery
          </a>
          <a className="secondary-button" href="#about">
            About Project
          </a>
        </div>
      </motion.div>

      <motion.div
        className="hero-canvas-card hero-gif-card"
        initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.15 }}
      >
        <img
          src="/images/placeholders/hero.gif"
          alt="Nailong animation"
          className="hero-gif"
        />
      </motion.div>
    </section>
  )
}

function NailongPage() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [selectedImage, setSelectedImage] = useState(null)

  const filteredImages = useMemo(() => {
    if (activeCategory === "All") return images
    return images.filter((img) => img.category === activeCategory)
  }, [activeCategory])

  return (
    <main className="app-shell">
      <HeroGif />

      <section id="gallery" className="section intro-section">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <p className="eyebrow">不同的奶龙们</p>
          <h2>Choose a style zone</h2>
          <p>
            This is a starter project for a cool Nailong-style gallery. Replace the placeholder images in
            <code> public/images/placeholders/ </code>
            with your own images later.
          </p>
        </motion.div>

        <CategoryTabs
          categories={categories}
          activeCategory={activeCategory}
          onChange={setActiveCategory}
        />

        <ImageGallery images={filteredImages} onSelect={setSelectedImage} />
      </section>

      <section className="section three-section">
        <div className="section-heading narrow">
          <p className="eyebrow">3D showcase</p>
          <h2>Rotating image wall</h2>
          <p>
            A simple React Three Fiber scene. You can drag to rotate the camera. Later, you can put real Nailong
            pictures or AI-generated images here.
          </p>
        </div>
        <ThreeDGallery images={images.slice(0, 8)} />
      </section>

      <section id="about" className="section about-section">
        <div className="about-card">
          <p className="eyebrow">Project idea</p>
          <h2>Nailongverse</h2>
          <p>
            A playful, AI-assisted image gallery website with category filtering, animated cards, modal preview,
            responsive layout, and a small 3D scene. This is designed as a clean base for your own images.
          </p>
          <div className="tech-list">
            <span>React</span>
            <span>Vite</span>
            <span>Framer Motion</span>
            <span>Three.js</span>
            <span>React Three Fiber</span>
          </div>
        </div>
      </section>

      <ImageModal image={selectedImage} onClose={() => setSelectedImage(null)} />
    </main>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/nailong" element={<NailongPage />} />
        <Route path="/kobe" element={<KobePage />} />
      </Routes>
    </BrowserRouter>
  )
}
