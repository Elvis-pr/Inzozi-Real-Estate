import { collection, getDocs, getDoc, doc, addDoc, query, where, deleteDoc, updateDoc, orderBy, limit, startAfter, documentId } from 'firebase/firestore';
import { db, storage } from './firebase.js';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { v4 as uuidv4 } from 'uuid';

export const fetchListingsFromAPI = async (filters = {}, options = {}) => {
  const listingsCollectionRef = collection(db, 'listings');
  const qConstraints = [];

  // Add filters to the query
  if (filters.type && filters.type !== 'All') {
    qConstraints.push(where('type', '==', filters.type));
  }
  if (filters.maxPrice) {
    qConstraints.push(where('price', '<=', filters.maxPrice));
  }
  // Note: Firestore doesn't support native full-text search. The search term filter
  // is now applied on the client-side after fetching paginated results.
  // For a more robust solution, a third-party service like Algolia is recommended.

  // Add ordering - required for pagination cursors
  qConstraints.push(orderBy('createdAt', 'desc'));

  // Add pagination
  const PAGE_SIZE = 6;
  qConstraints.push(limit(PAGE_SIZE));
  if (options.lastVisible) {
    qConstraints.push(startAfter(options.lastVisible));
  }

  const q = query(listingsCollectionRef, ...qConstraints);
  const querySnapshot = await getDocs(q);

  let listingsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  const lastDoc = querySnapshot.docs[querySnapshot.docs.length - 1];

  // Apply search term filter on the client side
  if (filters.searchTerm) {
    listingsData = listingsData.filter(listing =>
      listing.title.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
      listing.description.toLowerCase().includes(filters.searchTerm.toLowerCase())
    );
  }

  return { listings: listingsData, lastDoc: lastDoc };
};

export const fetchListingById = async (id) => {
  const docRef = doc(db, 'listings', id);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    // The document ID in firestore is a string, so we return it as such
    return { id: docSnap.id, ...docSnap.data() };
  } else {
    throw new Error('Listing not found');
  }
};

export const fetchAgentById = async (agentId) => {
  const docRef = doc(db, 'users', agentId);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists() && docSnap.data().role === 'agent') {
    // Only return public-safe data
    const { email, displayName, photoURL } = docSnap.data();
    return { id: docSnap.id, email, displayName, photoURL };
  } else {
    throw new Error('Agent not found');
  }
};

export const fetchListingsByIds = async (ids) => {
  if (!ids || ids.length === 0) return [];
  // Firestore 'in' query is limited to 10 items per query.
  // For a larger number of favorites, multiple queries would be needed.
  const listingsCollectionRef = collection(db, 'listings');
  const q = query(listingsCollectionRef, where(documentId(), 'in', ids.slice(0, 10)));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const createListing = async (listingData) => {
  try {
    const listingsCollectionRef = collection(db, 'listings');
    const docRef = await addDoc(listingsCollectionRef, listingData);
    return docRef.id;
  } catch (error) {
    console.error("Error adding document: ", error);
    throw new Error("Could not create the listing in the database.");
  }
};

export const deleteImageByUrl = async (imageUrl) => {
  try {
    const imageRef = ref(storage, imageUrl);
    await deleteObject(imageRef);
    return true;
  } catch (error) {
    console.error("Error deleting image: ", error);
    // We don't throw here, as failing to delete an old image shouldn't block the listing update.
  }
};

export const uploadImages = async (files, userId) => {
  const imageUrls = [];
  // We use Promise.all to upload all files in parallel for better performance
  await Promise.all(
    files.map(async (file) => {
      // Create a unique path for each image
      const imageRef = ref(storage, `listings/${userId}/${file.name}-${uuidv4()}`);
      await uploadBytes(imageRef, file);
      const url = await getDownloadURL(imageRef);
      imageUrls.push(url);
    })
  );
  return imageUrls;
};

export const updateListing = async (listingId, listingData) => {
  try {
    const listingDocRef = doc(db, 'listings', listingId);
    await updateDoc(listingDocRef, listingData);
    return true;
  } catch (error) {
    console.error("Error updating document: ", error);
    throw new Error("Could not update the listing in the database.");
  }
};

export const fetchListingsByAgent = async (agentId) => {
  const listingsCollectionRef = collection(db, 'listings');
  const q = query(listingsCollectionRef, where("agentId", "==", agentId));
  const querySnapshot = await getDocs(q);
  const listings = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  return listings;
};

export const deleteListing = async (listingId) => {
  try {
    const listingDocRef = doc(db, 'listings', listingId);
    await deleteDoc(listingDocRef);
    return true;
  } catch (error) {
    console.error("Error deleting document: ", error);
    throw new Error("Could not delete the listing.");
  }
};

export const updateUserProfile = async (userId, profileData) => {
  try {
    const userDocRef = doc(db, 'users', userId);
    // We only allow updating specific fields for security
    await updateDoc(userDocRef, {
      displayName: profileData.displayName,
      bio: profileData.bio,
      photoURL: profileData.photoURL,
    });
  } catch (error) {
    console.error("Error updating user profile: ", error);
    throw new Error("Could not update user profile.");
  }
};

export const sendAgentContactRequest = (contactDetails) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('--- Agent Contact Request Sent ---');
      console.log('Details:', contactDetails);
      resolve({ success: true, message: 'Your message has been sent to the agent.' });
    }, 700);
  });
};