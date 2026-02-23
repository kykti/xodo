# Xodo: Privacy & Keyboard-first Todo App
An End-to-End Encrypted (E2EE), keyboard-centric productivity web app with Unix-like commands

> try out here: [https://xodo.ktiong.com](https://xodo.ktiong.com)

<img src="img/todo.png">

## 1. Why it's secure?
Below is the high-level overview of the registration workflow. For visitors, data is unencrypted and is stored in users' browser IndexedDB.

<img src="img/workflow.png">

In other words, only your Google account name and email address are ever known to us. All your todo data is encrypted locally before being securely synced to the cloud, ensuring only YOU can read your tasks.

<img src="img/encrypt.gif">

## 2. Unix-like commands = Low learning curve = More productivity
You can use your favorite Unix commands to boost your productivity in Xodo. If you already know them, there's basically no learning curve.

> *See the full [list of commands](https://www.ktiong.com/blog/xodo-doc) supported.*

<img src="img/unix.gif">


## 3. Tech Stack
### Frontend
- **Next.js**, **Tailwind CSS**, GSAP, Masonry
### Backend
- **Firebase** (OAuth2 & Firestore)
### Cryptography
- Web Crypto API (**PBKDF2** for hashing, **AES-GCM** for en/decryption)

## 4. Firebase setup (required for local development)
1. In Firebase Console, open your project → **Project settings** → **Your apps** → select your **Web app**.
2. Copy the Firebase config values (`apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId`, optional `measurementId`).
3. Create `.env.local` from `.env.local.example` and paste the values.
4. Restart the Next.js dev server after changing env vars.

If you see `Firebase: Error (auth/invalid-api-key)`, your `NEXT_PUBLIC_FIREBASE_API_KEY` is missing, placeholder, or from a different Firebase project than the rest of your config.