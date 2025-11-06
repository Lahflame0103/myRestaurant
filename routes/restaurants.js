const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');

// Get all restaurants
router.get('/', async (req, res) => {
  try {
    console.log('🔄 Fetching all restaurants');
    
    // Mock restaurant data (same as frontend)
    const mockRestaurants = [
      {
        id: '1',
        name: 'The Gourmet Kitchen',
        address: '123 Kingsway, Maseru',
        cuisine: 'International',
        rating: 4.5,
        image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&h=300&fit=crop',
        priceLevel: 2,
        description: 'A fine dining experience with international cuisine and excellent service.',
        phone: '+266 1234 5678',
        hours: 'Mon-Sun: 8:00 AM - 10:00 PM'
      },
      {
        id: '2',
        name: 'Sesotho Traditional',
        address: '456 Main Road, Maseru',
        cuisine: 'Traditional Basotho',
        rating: 4.2,
        image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=500&h=300&fit=crop',
        priceLevel: 1,
        description: 'Authentic Basotho cuisine in a traditional setting.',
        phone: '+266 2345 6789',
        hours: 'Mon-Sat: 7:00 AM - 9:00 PM'
      },
      {
        id: '3',
        name: 'Pizza Palace',
        address: '789 Pioneer Road, Maseru',
        cuisine: 'Italian',
        rating: 4.0,
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&h=300&fit=crop',
        priceLevel: 2,
        description: 'The best pizza in town with fresh ingredients and fast delivery.',
        phone: '+266 3456 7890',
        hours: 'Mon-Sun: 10:00 AM - 11:00 PM'
      },
      {
        id: '4',
        name: 'Ocean Blue Seafood',
        address: '321 Hillsview, Maseru',
        cuisine: 'Seafood',
        rating: 4.7,
        image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=500&h=300&fit=crop',
        priceLevel: 3,
        description: 'Fresh seafood dishes with ocean views and premium service.',
        phone: '+266 4567 8901',
        hours: 'Tue-Sun: 11:00 AM - 10:00 PM'
      },
      {
        id: '5',
        name: 'Green Leaf Vegan',
        address: '654 Constitution Road, Maseru',
        cuisine: 'Vegan',
        rating: 4.3,
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&h=300&fit=crop',
        priceLevel: 2,
        description: 'Healthy vegan and vegetarian options in a cozy atmosphere.',
        phone: '+266 5678 9012',
        hours: 'Mon-Sun: 8:00 AM - 8:00 PM'
      }
    ];

    res.json(mockRestaurants);
  } catch (error) {
    console.error('❌ Error fetching restaurants:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get single restaurant
router.get('/:id', async (req, res) => {
  try {
    const restaurantId = req.params.id;
    console.log('🔄 Fetching restaurant with ID:', restaurantId);
    
    // Mock restaurant data
    const mockRestaurants = [
      {
        id: '1',
        name: 'The Gourmet Kitchen',
        address: '123 Kingsway, Maseru',
        cuisine: 'International',
        rating: 4.5,
        image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&h=300&fit=crop',
        priceLevel: 2,
        description: 'A fine dining experience with international cuisine and excellent service.',
        phone: '+266 1234 5678',
        hours: 'Mon-Sun: 8:00 AM - 10:00 PM'
      },
      {
        id: '2',
        name: 'Sesotho Traditional',
        address: '456 Main Road, Maseru',
        cuisine: 'Traditional Basotho',
        rating: 4.2,
        image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=500&h=300&fit=crop',
        priceLevel: 1,
        description: 'Authentic Basotho cuisine in a traditional setting.',
        phone: '+266 2345 6789',
        hours: 'Mon-Sat: 7:00 AM - 9:00 PM'
      },
      {
        id: '3',
        name: 'Pizza Palace',
        address: '789 Pioneer Road, Maseru',
        cuisine: 'Italian',
        rating: 4.0,
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&h=300&fit=crop',
        priceLevel: 2,
        description: 'The best pizza in town with fresh ingredients and fast delivery.',
        phone: '+266 3456 7890',
        hours: 'Mon-Sun: 10:00 AM - 11:00 PM'
      },
      {
        id: '4',
        name: 'Ocean Blue Seafood',
        address: '321 Hillsview, Maseru',
        cuisine: 'Seafood',
        rating: 4.7,
        image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=500&h=300&fit=crop',
        priceLevel: 3,
        description: 'Fresh seafood dishes with ocean views and premium service.',
        phone: '+266 4567 8901',
        hours: 'Tue-Sun: 11:00 AM - 10:00 PM'
      },
      {
        id: '5',
        name: 'Green Leaf Vegan',
        address: '654 Constitution Road, Maseru',
        cuisine: 'Vegan',
        rating: 4.3,
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&h=300&fit=crop',
        priceLevel: 2,
        description: 'Healthy vegan and vegetarian options in a cozy atmosphere.',
        phone: '+266 5678 9012',
        hours: 'Mon-Sun: 8:00 AM - 8:00 PM'
      }
    ];

    const restaurant = mockRestaurants.find(r => r.id === restaurantId);
    
    if (!restaurant) {
      return res.status(404).json({ error: 'Restaurant not found' });
    }
    
    res.json(restaurant);
  } catch (error) {
    console.error('❌ Error fetching restaurant:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;