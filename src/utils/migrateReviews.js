import { db } from '../firebase';
import { collection, getDocs, updateDoc, doc } from 'firebase/firestore';

export const migrateReviewsToCurrentUser = async (currentUserId, currentUserEmail) => {
  try {
    console.log('🔄 Starting review migration...');
    console.log('👤 Current User ID:', currentUserId);
    console.log('📧 Current User Email:', currentUserEmail);
    
    const reviewsRef = collection(db, 'reviews');
    const querySnapshot = await getDocs(reviewsRef);
    let updatedCount = 0;
    
    const updates = [];
    
    querySnapshot.forEach((docSnapshot) => {
      const review = docSnapshot.data();
      console.log('📝 Review found:', {
        id: docSnapshot.id,
        currentUserId: review.userId,
        currentUserName: review.userName
      });
      
      // If review doesn't have userId or has wrong userId, update it
      if (!review.userId || review.userId !== currentUserId) {
        console.log('🔄 Review needs update:', docSnapshot.id);
        updates.push(
          updateDoc(doc(db, 'reviews', docSnapshot.id), {
            userId: currentUserId,
            userName: currentUserEmail
          })
        );
        updatedCount++;
      }
    });
    
    if (updates.length > 0) {
      await Promise.all(updates);
      console.log(`✅ Successfully migrated ${updatedCount} reviews to user ${currentUserId}`);
      return { success: true, updatedCount };
    } else {
      console.log('✅ No reviews need migration');
      return { success: true, updatedCount: 0 };
    }
  } catch (error) {
    console.error('❌ Migration failed:', error);
    return { success: false, error: error.message };
  }
};