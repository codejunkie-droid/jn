import './PromoGrid.css';

export default function PromoGrid() {
  const promos = [
    { title: "Nightmare Unleashed", desc: "Get Resident Evil Requiem with select GeForce RTX 50 Series", brand: "NVIDIA", label: "REDEEM RESIDENT EVIL", action: "↗", style: "white" },
    { title: "Win back your order", desc: "Buy a selected electriQ monitor for a chance to win your money back", brand: "electriQ", action: "↗", style: "white", imageRight: true },
    { title: "Trade in your old tech", desc: "and save even more", brand: "Sell your old tech", badge: "GET UP TO £1090", action: "↗", style: "white", imageRight: true },
    { title: "Free delivery", desc: "on all LG OLED UltraGear monitors", brand: "LG", action: "↗", style: "white", imageRight: true },
  ];

  return (
    <section className="promo-section container">
      
      <div className="promo-grid-4">
        {promos.map((promo, idx) => (
          <div key={idx} className={`promo-card promo-card-${promo.style}`}>
            {promo.badge && <div className="promo-badge">{promo.badge}</div>}
            {promo.label && <div className="promo-label yellow">{promo.label}</div>}
            
            <div className="promo-content">
              <h3>{promo.title}</h3>
              <p>{promo.desc}</p>
              <div className="promo-brand">{promo.brand}</div>
            </div>
            {/* The blue action button at the bottom right */}
            <div className="promo-action">
              <span className="action-circle">{promo.action}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="promo-grid-2">
         <div className="promo-card promo-card-dark" style={{background: '#0f172a', color: 'white'}}>
           <div className="promo-content text-center" style={{padding: '3rem', width: '100%', alignItems: 'center'}}>
             <div style={{color: '#00dc82', fontWeight: 800, fontSize:'2rem'}}>GO refurb</div>
             <p style={{fontSize: '1.2rem', marginBottom: '1rem'}}>You won't believe it's refurbished.</p>
             <button className="btn btn-primary" style={{backgroundColor: '#0060df', border: 'none', padding: '0.75rem 2rem', fontSize:'1.2rem'}}>Shop now ↗</button>
           </div>
         </div>
         <div className="promo-card promo-card-dark" style={{background: '#2e1065', color: 'white'}}>
           <div className="promo-content text-center" style={{padding: '3rem', width: '100%', alignItems: 'center'}}>
             <h2 style={{fontSize:'2.5rem', fontWeight: 800, lineHeight: 1.1, marginBottom: '1rem'}}>Awarded<br/>Best Online<br/>Gaming Retailer</h2>
             <button className="btn btn-primary" style={{backgroundColor: 'transparent', border:'2px solid white', padding: '0.5rem 2rem', fontSize:'1.2rem'}}>Shop gaming ↗</button>
           </div>
         </div>
      </div>

    </section>
  );
}
