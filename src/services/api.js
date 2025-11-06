import { db } from '../firebase';
import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  getDocs, 
  query, 
  where, 
  orderBy,
  serverTimestamp 
} from 'firebase/firestore';

// Enhanced restaurant data with more details
const restaurantsData = [
  {
    id: '1',
    name: 'The Gourmet Kitchen',
    address: '123 Kingsway, Maseru',
    cuisine: 'International Fusion',
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop',
    priceLevel: 3,
    description: 'Experience world-class dining with our international fusion cuisine. Perfect for romantic dinners and business meetings.',
    phone: '+266 1234 5678',
    hours: 'Mon-Sun: 8:00 AM - 10:00 PM',
    featured: true
  },
  {
    id: '2',
    name: 'Sesotho Traditional',
    address: '456 Main Road, Maseru',
    cuisine: 'Traditional Basotho',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600&h=400&fit=crop',
    priceLevel: 2,
    description: 'Authentic Basotho cuisine served in a traditional setting. Taste the real flavors of Lesotho.',
    phone: '+266 2345 6789',
    hours: 'Mon-Sat: 7:00 AM - 9:00 PM',
    featured: true
  },
  {
    id: '3',
    name: 'Pizza Palace',
    address: '789 Pioneer Road, Maseru',
    cuisine: 'Italian',
    rating: 4.2,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop',
    priceLevel: 2,
    description: 'The best artisanal pizza in town! Fresh ingredients, authentic recipes, and fast delivery.',
    phone: '+266 3456 7890',
    hours: 'Mon-Sun: 10:00 AM - 11:00 PM'
  },
  {
    id: '4',
    name: 'Ocean Blue Seafood',
    address: '321 Hillsview, Maseru',
    cuisine: 'Seafood',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=600&h=400&fit=crop',
    priceLevel: 4,
    description: 'Fresh seafood imported daily. Enjoy ocean-fresh flavors with stunning views.',
    phone: '+266 4567 8901',
    hours: 'Tue-Sun: 11:00 AM - 10:00 PM',
    featured: true
  },
  {
    id: '5',
    name: 'Green Leaf Vegan',
    address: '654 Constitution Road, Maseru',
    cuisine: 'Vegan & Vegetarian',
    rating: 4.4,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=400&fit=crop',
    priceLevel: 2,
    description: 'Healthy, delicious vegan and vegetarian options. Perfect for health-conscious diners.',
    phone: '+266 5678 9012',
    hours: 'Mon-Sun: 8:00 AM - 8:00 PM'
  },
  {
    id: '6',
    name: 'Steakhouse Prime',
    address: '987 Independence Avenue, Maseru',
    cuisine: 'Steakhouse',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=600&h=400&fit=crop',
    priceLevel: 4,
    description: 'Premium cuts, perfect grilling. The ultimate steak experience in Maseru.',
    phone: '+266 6789 0123',
    hours: 'Mon-Sat: 5:00 PM - 11:00 PM'
  }
];

// Get all restaurants
export const getRestaurants = async () => {
  return restaurantsData;
};

// Get single restaurant
export const getRestaurant = async (id) => {
  const restaurant = restaurantsData.find(r => r.id === id);
  if (!restaurant) {
    throw new Error('Restaurant not found');
  }
  return restaurant;
};

// Get reviews for a restaurant
export const getRestaurantReviews = async (restaurantId) => {
  try {
    const reviewsRef = collection(db, 'reviews');
    const q = query(
      reviewsRef, 
      where('restaurantId', '==', restaurantId),
      orderBy('createdAt', 'desc')
    );
    
    const querySnapshot = await getDocs(q);
    const reviews = [];
    
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      reviews.push({ 
        id: doc.id, 
        ...data,
        createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : new Date(),
        updatedAt: data.updatedAt?.toDate ? data.updatedAt.toDate() : new Date()
      });
    });
    
    return reviews;
  } catch (error) {
    console.error('Error getting reviews:', error);
    return [];
  }
};

// Get reviews for a user
export const getUserReviews = async (userId) => {
  try {
    const reviewsRef = collection(db, 'reviews');
    const q = query(
      reviewsRef, 
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    
    const querySnapshot = await getDocs(q);
    const reviews = [];
    
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      const review = { 
        id: doc.id, 
        ...data,
        createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : new Date(),
        updatedAt: data.updatedAt?.toDate ? data.updatedAt.toDate() : new Date()
      };
      
      const restaurant = restaurantsData.find(r => r.id === review.restaurantId);
      reviews.push({
        ...review,
        restaurantName: restaurant?.name || 'Unknown Restaurant',
        restaurantImage: restaurant?.image,
        restaurantCuisine: restaurant?.cuisine
      });
    });
    
    return reviews;
  } catch (error) {
    console.error('Error getting user reviews:', error);
    return [];
  }
};

// Create a review
export const createReview = async (reviewData) => {
  try {
    const reviewsRef = collection(db, 'reviews');
    const docRef = await addDoc(reviewsRef, {
      ...reviewData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    
    return { 
      id: docRef.id, 
      ...reviewData,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  } catch (error) {
    console.error('Error creating review:', error);
    throw error;
  }
};

// Update a review
export const updateReview = async (reviewId, reviewData) => {
  try {
    const reviewRef = doc(db, 'reviews', reviewId);
    await updateDoc(reviewRef, {
      rating: reviewData.rating,
      comment: reviewData.comment,
      updatedAt: serverTimestamp()
    });
    
    return { id: reviewId, ...reviewData };
  } catch (error) {
    console.error('Error updating review:', error);
    throw error;
  }
};

// Delete a review
export const deleteReview = async (reviewId) => {
  try {
    const reviewRef = doc(db, 'reviews', reviewId);
    await deleteDoc(reviewRef);
    return { message: 'Review deleted successfully' };
  } catch (error) {
    console.error('Error deleting review:', error);
    throw error;
  }
};