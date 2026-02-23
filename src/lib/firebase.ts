import { initializeApp, type FirebaseOptions } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const envConfig = {
  NEXT_PUBLIC_FIREBASE_API_KEY: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  NEXT_PUBLIC_FIREBASE_PROJECT_ID: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  NEXT_PUBLIC_FIREBASE_APP_ID: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const missingEnvKeys = Object.entries(envConfig)
  .filter(([, value]) => !value || value.includes('YOUR_'))
  .map(([key]) => key);

if (missingEnvKeys.length > 0) {
  throw new Error(
    `[Firebase Config] Missing or placeholder environment variables: ${missingEnvKeys.join(', ')}. ` +
      'Create .env.local using .env.local.example and paste the Firebase Web app config from Firebase Console > Project settings > Your apps.'
  );
}

const firebaseConfig: FirebaseOptions = {
  apiKey: envConfig.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: envConfig.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: envConfig.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: envConfig.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: envConfig.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: envConfig.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

const toErrorMessage = (error: unknown) => {
  if (error instanceof Error) {
    return error.message;
  }

  return String(error);
};

// Initialize Firebase
let app;

try {
  app = initializeApp(firebaseConfig);
} catch (error) {
  throw new Error(
    `[Firebase Config] Failed to initialize Firebase app. Verify all NEXT_PUBLIC_FIREBASE_* values in .env.local match the Firebase Web app config exactly. Original error: ${toErrorMessage(error)}`
  );
}

// Initialize Firebase Authentication and get a reference to the service
export const auth = (() => {
  try {
    return getAuth(app);
  } catch (error) {
    throw new Error(
      `[Firebase Auth] Failed to initialize Authentication. This commonly happens when NEXT_PUBLIC_FIREBASE_API_KEY is incorrect or belongs to a different Firebase project. Original error: ${toErrorMessage(error)}`
    );
  }
})();

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

// Google Auth Provider
export const googleProvider = new GoogleAuthProvider();

export default app;
