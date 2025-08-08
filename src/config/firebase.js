import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import storage from '@react-native-firebase/storage';

// Firebase configuration
const firebaseConfig = {
  // Your Firebase config will be automatically detected from google-services.json
  // and GoogleService-Info.plist files
};

// Initialize Firebase services
const initializeFirebase = () => {
  // Firebase is automatically initialized when the app starts
  // No additional configuration needed for React Native Firebase
};

// Export Firebase services
export { auth, firestore, storage, initializeFirebase };
export default firebaseConfig; 