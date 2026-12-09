# MoveIt – Vehicle Request Portal

Live: https://vehicle-request-portal.diamondj04102026.workers.dev

- **Sign-in:** Firebase Authentication (email + password). No passwords are stored in the code or in Firestore.
- **Data:** Cloud Firestore, project `profjero-codelab`
  - `users/{uid}`: portal profile for each Firebase login (name, email, role, department, rank, active)
  - `settings/app`: departments, vehicles, drivers, destinations, fuel prices, acting director, counters
  - `settings/setup`: marks that the first Administrator has set the portal up
  - `requests/{id}`: one document per vehicle request
  - `fuel/{id}`: one document per fuel requisition
  - `claims/{id}`: one document per claim
  - `notifications/{userId}`: each person's notifications
  - Changes from other users show up live (Firestore `onSnapshot`).
- **Hosting:** Cloudflare Worker (`src/worker.js`), which serves `public/index.html` and the bundled Firebase SDK.

## One-time Firebase setup (console.firebase.google.com → profjero-codelab)

1. **Authentication → Get started → Sign-in method → Email/Password → Enable.**
2. **Authentication → Settings → Authorized domains → Add** `vehicle-request-portal.diamondj04102026.workers.dev`
   (needed for password-reset emails).
3. **Authentication → Users → Add user**: create the Administrator's email and password.
4. **Firestore Database → Rules**: paste in `firestore.rules`, then **Publish**.
5. Open the portal and sign in as that Administrator. On an empty portal, the first sign-in becomes
   the Administrator: enter your name, then add everyone else under **Users**.
   Do this right after publishing the rules.

## Managing users

- **Add:** Users page → Create login. This creates the Firebase login and shows a temporary password.
  The person must choose a new password when they first sign in.
- **Forgot password:** use "Forgot password?" on the sign-in page, or "Send password reset" on the Users page.
- **Locked out as Administrator:** in Firebase console → Authentication → Users, reset your password; or in Firestore,
  open `users/<your uid>` and set `active` to `true` and `role` to `admin`.
- **Disable / Remove:** takes away portal access straight away. To delete the Firebase login itself,
  delete it in Authentication → Users.

## Develop / deploy

```bash
npm install
npm run dev      # http://localhost:8787 (real Firebase project)
npm run deploy   # build the Firebase bundle and deploy to Cloudflare
```

To test without touching real data, run the Firebase emulators (`npx firebase-tools emulators:start --only auth,firestore`)
and open http://localhost:8787/?emulator. The emulators also apply `firestore.rules`.
