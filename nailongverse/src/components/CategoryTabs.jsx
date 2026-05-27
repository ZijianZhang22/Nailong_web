export default function CategoryTabs({ categories, activeCategory, onChange }) {
  return (
    <div id="gallery" className="category-tabs">
      {categories.map((category) => (
        <button
          key={category}
          className={category === activeCategory ? 'category-button active' : 'category-button'}
          onClick={() => onChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  )
}
