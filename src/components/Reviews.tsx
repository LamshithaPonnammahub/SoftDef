import { Star } from 'lucide-react';
import './Reviews.css';

const Reviews = () => {
  return (
    <section className="reviews container relative">
      <div className="section-header center reviews-title-wrapper">
        <h2 className="section-title">Customer Review</h2>
      </div>


      <div className="reviews-horizontal-grid">
        {/* Review 4 (Horizontal) */}
        <div className="review-card-horizontal">
          <div className="review-header">
            <div className="avatar">
              <img src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="Stella" />
            </div>
            <div className="review-meta">
              <h4>Stella Rose</h4>
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={10} fill="#F5C518" color="#F5C518" />
                ))}
              </div>
            </div>
          </div>
          <p className="review-text">
            I recently added a beautiful desk decoration plant to my workspace, and it has made such a positive difference!
          </p>
        </div>

        {/* Review 5 (Horizontal) */}
        <div className="review-card-horizontal">
          <div className="review-header">
            <div className="avatar">
              <img src="https://i.pravatar.cc/150?u=a04258a2462d826712d" alt="John" />
            </div>
            <div className="review-meta">
              <h4>John Doe</h4>
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={10} fill="#F5C518" color="#F5C518" />
                ))}
              </div>
            </div>
          </div>
          <p className="review-text">
            The greenery adds a touch of nature and serenity to my desk, making it feel more inviting and calming.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
