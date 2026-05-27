import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import CategoryTabs from "../components/CategoryTabs.jsx"
import ImageGallery from "../components/ImageGallery.jsx"
import ImageModal from "../components/ImageModal.jsx"
import { kobeImages, kobeCategories } from "../data/kobeImages.js"

export default function KobePage() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [selectedImage, setSelectedImage] = useState(null)

  const filteredImages = useMemo(() => {
    if (activeCategory === "All") return kobeImages
    return kobeImages.filter((img) => img.category === activeCategory)
  }, [activeCategory])

  return (
    <main className="kobe-page">
      <section className="kobe-hero">
        <motion.div
          className="kobe-hero-content"
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
        >
          <Link className="back-link" to="/">
            ← Back Home
          </Link>

          <p className="eyebrow kobe-eyebrow">Purple Gold Abstract</p>
          <h1>Kobe Abstract</h1>
          <p className="kobe-subtitle">
            一个偏海报、球场灯光、紫金渐变和动态剪影的抽象主题页。
            这个页面刻意和奶龙页区分开：更暗、更锐利、更运动海报风。
          </p>

          <div className="kobe-hero-actions">
            <a className="primary-button kobe-primary" href="#kobe-gallery">
              View Gallery
            </a>
            <a className="secondary-button" href="#kobe-about">
              Page Idea
            </a>
          </div>
        </motion.div>

        <motion.div
          className="kobe-poster-card"
          initial={{ opacity: 0, scale: 0.92, rotate: 3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.15 }}
        >
          <div className="kobe-number">24</div>
          <div className="kobe-ball"></div>
          <p>MAMBA<br />ABSTRACT</p>
        </motion.div>
      </section>

      <section id="kobe-gallery" className="section kobe-gallery-section">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <p className="eyebrow kobe-eyebrow">Style zones</p>
          <h2>Choose a Kobe style</h2>
          <p>
            图片先放在 <code>public/images/kobe/</code> 里面。
            你可以用自己的抽象图替换 kobe-01.jpg 到 kobe-08.jpg。
          </p>
        </motion.div>

        <CategoryTabs
          categories={kobeCategories}
          activeCategory={activeCategory}
          onChange={setActiveCategory}
        />

        <ImageGallery images={filteredImages} onSelect={setSelectedImage} />
      </section>

      <section id="kobe-about" className="section about-section">
        <div className="about-card kobe-about-card">
          <p className="eyebrow kobe-eyebrow">Page idea</p>
          <h2>Not cute, more poster-like</h2>
          <p>
            这个 Kobe 页面和奶龙页面的风格不同：奶龙偏可爱和混乱，
            Kobe 页面偏紫金、运动海报、舞台灯光、强对比和纪念感。
          </p>
          <div className="tech-list">
            <span>React Router</span>
            <span>Theme Page</span>
            <span>Image Gallery</span>
            <span>Framer Motion</span>
          </div>
        </div>
      </section>

      <ImageModal image={selectedImage} onClose={() => setSelectedImage(null)} />
    </main>
  )
}
