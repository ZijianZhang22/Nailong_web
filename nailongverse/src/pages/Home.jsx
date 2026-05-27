import { Link } from "react-router-dom"
import { motion } from "framer-motion"

export default function Home() {
  return (
    <main className="home-page">
      <section className="home-hero">
        <motion.div
          className="home-hero-inner"
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
        >
          <p className="eyebrow">Abstract Gallery Universe</p>
          <h1>抽象宇宙</h1>
          <p className="home-subtitle">
            一个把不同主题做成独立视觉分区的 React 展示网站。
            你可以进入奶龙画廊，也可以进入 Kobe 抽象主题页。
          </p>

          <div className="home-card-grid">
            <Link className="home-theme-card nailong-theme" to="/nailong">
              <span>01</span>
              <h2>奶龙画廊</h2>
              <p>黄色、可爱、混乱、meme 风格的视觉展示区。</p>
            </Link>

            <Link className="home-theme-card kobe-theme" to="/kobe">
              <span>02</span>
              <h2>Kobe Abstract</h2>
              <p>紫金、球场灯光、动态剪影、海报式抽象风格。</p>
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  )
}
