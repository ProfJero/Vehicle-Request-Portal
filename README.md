# MoveIt – Vehicle Request Portal

Live: https://vehicle-request-portal.diamondj04102026.workers.dev

- **Frontend:** `public/index.html` (single-page app)
- **Database:** Cloud Firestore, project `profjero-codelab`
  - `moveit/meta`: users, departments, vehicles, drivers, destinations, settings
  - `moveit_requests/{id}`: one document per request
  - `moveit_notifs/{userId}`: each person's notifications
  - Changes from other users show up live (Firestore `onSnapshot`). The browser also keeps an offline cache.
- **Hosting:** Cloudflare Worker (`src/worker.js`), which serves the page and the bundled Firebase SDK.

## Develop / deploy

```bash
npm install
npm run dev      # local server on http://localhost:8787 (uses the real Firestore)
npm run deploy   # build the Firebase bundle and deploy to Cloudflare
```

## Firestore security rules

`firestore.rules` limits access to the portal's collections. To publish it, either paste it into
Firebase console → Firestore → Rules, or run `npx firebase-tools deploy --only firestore:rules`.

The portal uses its own accounts rather than Firebase Authentication, so anyone with the site's
Firebase config can read and write these collections. Moving sign-in to Firebase Auth would close that gap.

Default accounts on first run: `admin/admin123`, `dg/dg123`, `hod/hod123`, `officer/officer123`,
`transport/transport123`. Change these passwords right away.
