import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useProduct } from '../../context/ProductContext';
import ProductCard from '../../components/ProductCard/ProductCard';

const Wishlist = () => {
  const { wishlist } = useCart();
  const { getProductById } = useProduct();

  const wishlistProducts = wishlist
    .map(id => getProductById(id))
    .filter(p => p !== null);

  return (
    <div className="page-layout bg-soft">
      <div className="container section-sm">
        <div className="flex-between mb-2xl fade-in-up">
          <h1 className="page-title" style={{margin: 0}}>My Wishlist</h1>
          <span className="badge badge-primary">{wishlistProducts.length} Items</span>
        </div>

        {wishlistProducts.length === 0 ? (
          <div className="empty-state fade-in bg-card" style={{borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)'}}>
            <div className="empty-icon"><Heart size={64} /></div>
            <h2>Your Wishlist is Empty</h2>
            <p>Save items you love here to shop them later.</p>
            <Link to="/shop" className="btn btn-primary mt-2">Explore Products</Link>
          </div>
        ) : (
          <div className="product-grid">
            {wishlistProducts.map((product, index) => (
              <div key={product.id} className="fade-in-up" style={{animationDelay: `${index * 0.1}s`}}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
