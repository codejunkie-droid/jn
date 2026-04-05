import './CategoryGrid.css';

export default function CategoryGrid() {
  const categories = [
    {
      title: "LAPTOPS",
      links: ["Home/Everyday", "Gaming", "Business", "All in One"]
    },
    {
      title: "PCs",
      links: ["Gaming", "Business", "All in One"]
    },
    {
      title: "MONITORS",
      links: ["144Hz", "27\"", "Gaming"]
    },
    {
      title: "TABLETS",
      links: ["iPad", "Android", "Samsung"]
    },
    {
      title: "MOBILE PHONES",
      links: ["iPhone", "Android", "Refurbished"]
    }
  ];

  return (
    <section className="category-section container">
      <div className="category-grid">
        {categories.map((cat, idx) => (
          <div key={idx} className="category-card">
            <div className="category-image-placeholder">
              {/* Fake image representation for now */}
              <div style={{height: '120px', backgroundColor: '#f1f2f4', marginBottom: '1rem'}}></div>
            </div>
            <h4 className="category-title">{cat.title} <span>»</span></h4>
            <ul className="category-links">
              {cat.links.map((link, lidx) => (
                <li key={lidx}><a href="#">{link} <span style={{color: '#ccc', marginLeft: '0.25rem'}}>»</span></a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
