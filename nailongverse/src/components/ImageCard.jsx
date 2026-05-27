import { motion } from 'framer-motion'

export default function ImageCard({ image, onSelect }) {
  return (
    <motion.button
      className="image-card"
      onClick={() => onSelect(image)}
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 24 }}
      whileHover={{ y: -10, rotateX: 4, rotateY: -4, scale: 1.03 }}
      transition={{ duration: 0.35 }}
    >
      <div className="image-wrap">
        <img src={image.src} alt={image.title} />
      </div>
      <div className="card-info">
        <span>{image.category}</span>
        <h3>{image.title}</h3>
      </div>
    </motion.button>
  )
}
