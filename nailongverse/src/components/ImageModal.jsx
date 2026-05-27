import { AnimatePresence, motion } from 'framer-motion'

export default function ImageModal({ image, onClose }) {
  return (
    <AnimatePresence>
      {image && (
        <motion.div
          className="modal-backdrop"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="modal-card"
            onClick={(event) => event.stopPropagation()}
            initial={{ opacity: 0, y: 40, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.92 }}
          >
            <button className="modal-close" onClick={onClose}>×</button>
            <img src={image.src} alt={image.title} />
            <div>
              <p className="eyebrow">{image.category}</p>
              <h2>{image.title}</h2>
              <p>Replace this placeholder with one of your generated or collected character images.</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
