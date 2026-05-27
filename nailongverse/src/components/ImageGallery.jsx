import { motion } from 'framer-motion'
import ImageCard from './ImageCard.jsx'

export default function ImageGallery({ images, onSelect }) {
  return (
    <motion.div className="gallery-grid" layout>
      {images.map((image) => (
        <ImageCard key={image.id} image={image} onSelect={onSelect} />
      ))}
    </motion.div>
  )
}
