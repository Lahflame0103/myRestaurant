// Test route - add this before module.exports
router.get('/test', async (req, res) => {
  try {
    console.log('🧪 Testing reviews route...');
    
    // Get all reviews to see what's in the database
    const reviewsSnapshot = await db.collection('reviews').get();
    const allReviews = [];
    
    reviewsSnapshot.forEach(doc => {
      const data = doc.data();
      allReviews.push({
        id: doc.id,
        ...data,
        createdAt: data.createdAt ? data.createdAt.toDate() : 'No date',
        userId: data.userId || 'No user ID'
      });
    });
    
    console.log('📊 All reviews in database:', allReviews);
    
    res.json({
      message: 'Reviews test successful',
      totalReviews: allReviews.length,
      reviews: allReviews
    });
  } catch (error) {
    console.error('❌ Test failed:', error);
    res.status(500).json({ error: error.message });
  }
});