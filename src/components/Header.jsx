import { Search, User, MapPin, ShoppingBasket } from 'lucide-react';
import './Header.css';

export default function Header() {
  return (
    <header className="header-wrapper">
      {/* Top Utility Bar */}
      <div className="top-bar">
        <div className="container flex justify-between items-center top-bar-inner">
          <div className="brands-list flex items-center">
            {/* Mocked brands */}
            <span className="brand-active">laptops<strong>direct</strong></span>
            <span>appliances<strong>direct</strong></span>
            <span>drones<strong>direct</strong></span>
            <span>better<strong>bathrooms</strong></span>
            <span>furniture<strong>123</strong></span>
            <span>outdoor<strong>living</strong></span>
          </div>
        </div>
      </div>

      <div className="utility-bar">
         <div className="container flex justify-between items-center text-sm" style={{padding: '4px 1rem'}}>
           <div className="utility-left text-gray">Buying for Business?</div>
           <div className="utility-right flex flex-col align-end text-right">
             <span>Get sales advice from our team 7 days a week <strong style={{fontSize: '16px', color:'#1a1a1a'}}>0871 244 0934</strong></span>
             <span style={{fontSize: '10px', color: '#555'}}>Calls cost 13p per min plus your network access charge</span>
           </div>
         </div>
      </div>

      {/* Main Header */}
      <div className="main-header">
        <div className="container flex items-center justify-between main-header-inner">
          
          <div className="logo-section">
            <span className="logo-text">laptops<br/><strong>direct</strong><span className="logo-arrow">↗</span></span>
          </div>

          <div className="search-section flex">
            <input type="text" placeholder="Search for Anything..." className="search-input" />
            <button className="btn btn-primary search-btn flex items-center gap-1">SEARCH <Search size={16} /></button>
          </div>

          <div className="user-actions flex items-center gap-4">
            <div className="action-item flex flex-col items-center">
              <User size={24} />
              <span className="text-sm">Account</span>
            </div>
            <div className="action-item flex flex-col items-center">
              <MapPin size={24} />
              <span className="text-sm">Track Order</span>
            </div>
            <div className="action-item flex flex-col items-center">
              <ShoppingBasket size={24} />
              <span className="text-sm">Basket</span>
            </div>
          </div>
          
        </div>
      </div>

      {/* Primary Navigation */}
      <nav className="primary-nav">
        <div className="container flex items-center justify-between">
          <ul className="nav-links flex items-center gap-4 text-sm font-semibold">
            <li><a href="#">Laptops</a></li>
            <li><a href="#">PCs</a></li>
            <li><a href="#">Monitors</a></li>
            <li><a href="#">Gaming</a></li>
            <li><a href="#">Tablets & E-Readers</a></li>
            <li><a href="#">Accessories & Printing</a></li>
            <li><a href="#">Components & Storage</a></li>
            <li><a href="#">Phones</a></li>
            <li><a href="#">TVs</a></li>
            <li><a href="#">Drones</a></li>
            <li><a href="#">Servers & Networking</a></li>
          </ul>
          <div className="nav-right flex gap-4 text-sm font-semibold">
            <a href="#" className="promo-link">Sale & Promotions</a>
            <a href="#" className="help-link">Help & Advice</a>
          </div>
        </div>
      </nav>

      {/* Trust Bar Bottom */}
      <div className="trust-bar bg-gray">
        <div className="container flex justify-between items-center trust-bar-inner">
           <div className="trust-item flex items-center gap-2">
              <span className="stars-green">★★★★★</span> <span className="text-sm font-semibold">Rated Excellent</span>
           </div>
           <div className="trust-item flex items-center gap-2">
              <span className="font-bold">PayPal</span> <span className="text-sm">0% interest available<br/>on orders over £99</span>
           </div>
           <div className="trust-item flex items-center gap-2 text-sm">
             <span style={{fontSize: '20px'}}>📱</span> <span>Sell your old phone or laptop<br/>get up to £1250</span>
           </div>
           <div className="trust-item flex items-center gap-2 text-sm">
             <User size={18} /> <span>B2B Account Managers<br/>Call us today!</span>
           </div>
        </div>
      </div>

    </header>
  );
}
