import React, { useState, useEffect, useContext } from 'react';
import { useForm } from 'react-hook-form';
import api from '../../services/api';
import { AuthContext } from '../../context/AuthContext';
import './Reviews.css';

const Reviews = () => {
  const { user } = useContext(AuthContext);
  const [reviews, setReviews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const fetchReviews = async () => {
    try {
      const res = await api.get('/reviews/pending');
      setReviews(res.data.data);
    } catch (error) {
      console.error("Failed to fetch reviews", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      // For testing purposes, if no employeeId is provided, we assign it to ourselves
      // so it shows up in our own dashboard!
      const reviewData = {
        employeeId: data.employeeId || user._id,
        reviewerId: user._id,
        reviewType: data.reviewType
      };

      await api.post('/reviews', reviewData);
      reset();
      fetchReviews();
    } catch (error) {
      console.error("Failed to create review", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Reviews Management</h1>
        <p className="text-muted">Create review assignments and manage pending feedback.</p>
      </div>

      <div className="reviews-grid">
        {/* Form Section */}
        <div className="card">
          <h3 className="section-title">Assign New Review</h3>
          <form onSubmit={handleSubmit(onSubmit)} className="standard-form">
            <div className="form-group">
              <label className="form-label">Employee ID (MongoDB _id)</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder={`Leave blank to assign to yourself`}
                {...register('employeeId')} 
              />
              <p className="helper-text" style={{fontSize: '12px', color: 'gray', marginTop: '4px'}}>
                Leave blank to assign a self-review to test the dashboard.
              </p>
            </div>

            <div className="form-group">
              <label className="form-label">Review Type</label>
              <select className="form-input" {...register('reviewType', { required: true })}>
                <option value="Self">Self Review</option>
                <option value="Peer">Peer Review</option>
                <option value="Manager">Manager Review</option>
              </select>
            </div>

            <button type="submit" className="btn-primary w-100" disabled={isSubmitting}>
              {isSubmitting ? 'Assigning...' : 'Assign Review'}
            </button>
          </form>
        </div>

        {/* List Section */}
        <div className="card">
          <h3 className="section-title">Pending Reviews (Action Required)</h3>
          {isLoading ? (
            <p>Loading reviews...</p>
          ) : reviews.length === 0 ? (
            <p className="text-muted">You have no pending reviews to complete. Great job!</p>
          ) : (
            <div className="items-list">
              {reviews.map(review => (
                <div className="list-item" key={review._id}>
                  <div className="item-content">
                    <h4>Review for: {review.employeeId?.name || 'Yourself'}</h4>
                    <p className="text-muted">Type: {review.reviewType}</p>
                    <div className="item-meta">
                      <span className="badge warning">Status: {review.status}</span>
                    </div>
                  </div>
                  <button className="btn-light" style={{padding: '8px 16px', fontSize: '14px'}}>
                    Complete Review
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Reviews;
