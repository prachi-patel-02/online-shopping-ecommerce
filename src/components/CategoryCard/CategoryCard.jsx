import { Link } from 'react-router-dom';
import './CategoryCard.css';

const CategoryCard = ({ category, title, icon, image }) => {
  return (
    <Link to={`/shop/${category}`} className="category-card fade-in">
      <div className="category-card-bg">
        {image && <img src={image} alt={title} className="category-card-img" />}
      </div>
      <div className="category-card-content">
        <span className="category-icon">{icon}</span>
        <h4 className="category-title">{title}</h4>
      </div>
    </Link>
  );
};

export default CategoryCard;
