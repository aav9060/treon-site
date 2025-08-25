import './styles/footer.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCopyright } from '@fortawesome/free-regular-svg-icons';

const Footer = () => (
  <div className="footer">
    <p><FontAwesomeIcon icon={faCopyright} /> 2025 Dental Collaborative. All rights reserved.</p>
    <p className="signature">Site by Alex Vasilcoiu 🐭</p>
  </div>
);

export default Footer;
