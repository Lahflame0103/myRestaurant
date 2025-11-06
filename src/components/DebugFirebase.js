import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, getDocs } from 'firebase/firestore';

function FirebaseDebug() {
  const [allReviews, setAllReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllReviews();
  }, []);

  const fetchAllReviews = async () => {
    try {
      const reviewsRef = collection(db, 'reviews');
      const querySnapshot = await getDocs(reviewsRef);
      const reviews = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        reviews.push({ 
          id: doc.id, 
          ...data,
          // Show raw timestamp data
          createdAtRaw: data.createdAt,
          updatedAtRaw: data.updatedAt
        });
      });
      setAllReviews(reviews);
    } catch (error) {
      console.error('Error fetching all reviews:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div>Loading all reviews...</div>;
  }

  return (
    <div style={{ padding: '20px', background: '#f8f9fa', margin: '10px', borderRadius: '5px' }}>
      <h3>🔥 Firebase Reviews Debug</h3>
      <p><strong>Total Reviews in Database:</strong> {allReviews.length}</p>
      
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#e9ecef' }}>
            <th style={{ padding: '8px', border: '1px solid #ddd' }}>ID</th>
            <th style={{ padding: '8px', border: '1px solid #ddd' }}>Restaurant ID</th>
            <th style={{ padding: '8px', border: '1px solid #ddd' }}>User ID</th>
            <th style={{ padding: '8px', border: '1px solid #ddd' }}>User Name</th>
            <th style={{ padding: '8px', border: '1px solid #ddd' }}>Rating</th>
            <th style={{ padding: '8px', border: '1px solid #ddd' }}>Comment</th>
          </tr>
        </thead>
        <tbody>
          {allReviews.map(review => (
            <tr key={review.id}>
              <td style={{ padding: '8px', border: '1px solid #ddd', fontSize: '12px' }}>{review.id}</td>
              <td style={{ padding: '8px', border: '1px solid #ddd' }}>{review.restaurantId}</td>
              <td style={{ padding: '8px', border: '1px solid #ddd', fontSize: '12px' }}>{review.userId || 'NO USER ID'}</td>
              <td style={{ padding: '8px', border: '1px solid #ddd' }}>{review.userName || 'No Name'}</td>
              <td style={{ padding: '8px', border: '1px solid #ddd' }}>{review.rating}</td>
              <td style={{ padding: '8px', border: '1px solid #ddd' }}>{review.comment}</td>
            </tr>
          ))}
        </tbody>
      </table>
      
      <button onClick={fetchAllReviews} className="btn btn-primary mt-3">
        Refresh All Reviews
      </button>
    </div>
  );
}

export default FirebaseDebug;