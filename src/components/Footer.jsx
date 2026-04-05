import './Footer.css';
import { Calendar, MapPin, Headphones } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        
        {/* Why buy from us */}
        <div className="why-buy flex justify-between items-center text-left py-4">
          <h2 className="why-buy-title">People love us because...</h2>
          
          <div className="why-item flex gap-2">
            <Headphones size={32} />
            <div>
              <div className="font-bold">Knowledgeable Experts</div>
              <div className="text-sm text-gray" style={{fontStyle: 'italic'}}>Our expert team know our products inside out!</div>
            </div>
          </div>
          
          <div className="why-item flex gap-2">
            <Calendar size={32} />
            <div>
              <div className="font-bold">You Pick Your Delivery Day</div>
              <div className="text-sm text-gray" style={{fontStyle: 'italic'}}>You can choose any day to suit you between<br/>Monday & Saturday</div>
            </div>
          </div>

          <div className="why-item flex gap-2">
            <MapPin size={32} />
            <div>
              <div className="font-bold">We're Yorkshire Based</div>
              <div className="text-sm text-gray" style={{fontStyle: 'italic'}}>We're quick and easy to contact and have good<br/>honest values</div>
            </div>
          </div>
        </div>

        {/* Banners */}
        <div className="footer-banners">
          <div className="banner award-banner flex items-center justify-center">
             <span className="font-bold text-white">Proud winner 2025</span>
             <span className="text-white" style={{marginLeft: '1rem'}}>Gaming Retailer of the Year & Online Retailer of the Year</span>
          </div>
          
          <div className="banner clearpay-banner flex justify-between items-center">
             <div className="font-bold">Pay it in 4 interest-free instalments. <span style={{background: 'black', color: 'white', padding: '2px 8px', borderRadius: '12px'}}>clearpay</span></div>
             <div className="text-sm text-right">Clearpay is unregulated credit. Use responsibly.<br/>T&Cs & late fees up to £24 per purchase<br/>apply at clearpay.co.uk/terms</div>
          </div>
        </div>

        {/* PayPal Info */}
        <div className="paypal-info flex items-center justify-center text-sm gap-2">
          <span className="font-bold italic">PayPal CREDIT</span>
          <span>PayPal Credit Representative Example: Assumed credit limit <strong>£1,200</strong>. Representative <strong>23.9% APR (variable)</strong>. Purchase rate <strong>23.9% p.a (variable)</strong>.</span>
        </div>

        <hr className="footer-divider" />

        {/* Links Grid */}
        <div className="footer-links-grid flex justify-between">
          <div className="footer-col brand-col">
            <h3 className="font-bold" style={{color: '#002f6c', fontSize: '1.2rem'}}>buyitdirect<br/><span style={{color: '#ff0f4a', fontSize: '1rem'}}>GROUP</span></h3>
            <p className="text-sm text-gray mt-2">Laptops Direct are part of the Buy It Direct<br/>Group; Reg. No. 04171412</p>
          </div>

          <div className="footer-col">
            <h4 className="font-bold mb-2">Help and advice</h4>
            <ul className="text-sm text-gray">
              <li>Customer service</li>
              <li>Collection points</li>
              <li>Finance</li>
              <li>My account</li>
              <li>Track order</li>
              <li>Student and Key Worker Discount</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="font-bold mb-2">Services</h4>
            <ul className="text-sm text-gray">
              <li>Delivery</li>
              <li>Public sector enquiries</li>
              <li>Trade enquiries</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="font-bold mb-2">About us</h4>
            <ul className="text-sm text-gray">
              <li>About us</li>
              <li>Affiliates</li>
              <li>Careers</li>
              <li>Corporate site</li>
            </ul>
          </div>

          <div className="footer-col trustpilot-col text-right">
             <div className="text-sm mb-1">Check out our <strong>45,191</strong> reviews</div>
             <div className="text-green text-xl mb-1">★★★★★</div>
             <div className="font-bold text-sm">Trustpilot</div>
          </div>
        </div>
        
        {/* Payment Methods */}
        <div className="payment-methods flex justify-center gap-2 mt-4">
           {/* Placeholder for payment icons */}
           <div className="pay-icon">Mastercard</div>
           <div className="pay-icon">VISA</div>
           <div className="pay-icon">PayPal</div>
           <div className="pay-icon">Apple Pay</div>
           <div className="pay-icon">Google Pay</div>
           <div className="pay-icon">Clearpay</div>
        </div>

      </div>
    </footer>
  );
}
