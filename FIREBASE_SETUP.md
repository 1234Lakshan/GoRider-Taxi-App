# Firebase Configuration Guide for gorider

## Prerequisites

1. Create a Firebase project at [https://console.firebase.google.com/](https://console.firebase.google.com/)
2. Name your project: **gorider**

---

## Step 1: Enable Firebase Services

In your Firebase Console, enable the following services:

### Authentication
1. Go to **Authentication** → **Sign-in method**
2. Enable **Phone** authentication
3. Configure test phone numbers if needed for development

### Cloud Firestore
1. Go to **Firestore Database**
2. Click **Create database**
3. Start in **production mode** (we'll add security rules later)
4. Choose your region (Asia South - Mumbai for Sri Lanka)

### Firebase Realtime Database
1. Go to **Realtime Database**
2. Click **Create Database**
3. Start in **locked mode** (we'll add rules later)
4. Choose your region

### Cloud Storage
1. Go to **Storage**
2. Click **Get Started**
3. Use default security rules for now

### Cloud Messaging (FCM)
1. Go to **Cloud Messaging**
2. FCM is enabled by default

---

## Step 2: Add Apps to Firebase

### Add Android App (for both Rider and Driver apps)

#### For Rider App:
1. Click **Add app** → **Android**
2. Android package name: `com.gorider.gorider_rider`
3. App nickname: `gorider Rider`
4. Download `google-services.json`
5. Place it in: `gorider_rider/android/app/`

#### For Driver App:
1. Add another Android app
2. Android package name: `com.gorider.gorider_driver`
3. App nickname: `gorider Driver`
4. Download `google-services.json`
5. Place it in: `gorider_driver/android/app/`

### Add Web App (for Admin Panel)

1. Click **Add app** → **Web**
2. App nickname: `gorider Admin`
3. Enable Firebase Hosting
4. Copy the Firebase config object
5. Add to `gorider_admin/web/index.html` before `</body>`:

```html
<script type="module">
  import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
  
  const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
  };
  
  initializeApp(firebaseConfig);
</script>
```

---

## Step 3: Configure Android Apps

### Both Rider and Driver Apps

Edit `android/build.gradle`:
```gradle
buildscript {
    dependencies {
        classpath 'com.google.gms:google-services:4.4.0'
    }
}
```

Edit `android/app/build.gradle`:
```gradle
apply plugin: 'com.google.gms.google-services'

android {
    defaultConfig {
        minSdkVersion 21  // Changed from 19
    }
}
```

---

## Step 4: Firestore Security Rules

Go to **Firestore Database** → **Rules** and paste:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Drivers collection
    match /drivers/{driverId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update: if request.auth != null && 
                     (request.auth.uid == driverId || 
                      get(/databases/$(database)/documents/users/$(request.auth.uid)).data.type == 'admin');
    }
    
    // Rides collection
    match /rides/{rideId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update: if request.auth != null &&
                     (resource.data.riderId == request.auth.uid ||
                      resource.data.driverId == request.auth.uid ||
                      get(/databases/$(database)/documents/users/$(request.auth.uid)).data.type == 'admin');
    }
    
    // Pricing config - read by all, write by admin only
    match /pricingConfig/{doc} {
      allow read: if true;
      allow write: if request.auth != null &&
                     get(/databases/$(database)/documents/users/$(request.auth.uid)).data.type == 'admin';
    }
    
    // Earnings collection
    match /earnings/{driverId} {
      allow read: if request.auth != null && 
                    (request.auth.uid == driverId ||
                     get(/databases/$(database)/documents/users/$(request.auth.uid)).data.type == 'admin');
      allow write: if request.auth != null &&
                     get(/databases/$(database)/documents/users/$(request.auth.uid)).data.type == 'admin';
    }
  }
}
```

---

## Step 5: Realtime Database Rules

Go to **Realtime Database** → **Rules** and paste:

```json
{
  "rules": {
    "driver_locations": {
      "$driverId": {
        ".read": true,
        ".write": "$driverId === auth.uid"
      }
    },
    "active_rides": {
      "$rideId": {
        ".read": true,
        ".write": true
      }
    }
  }
}
```

---

## Step 6: Storage Rules

Go to **Storage** → **Rules** and paste:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /driver_documents/{driverId}/{document} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == driverId;
    }
    
    match /profile_photos/{userId}/{photo} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

---

## Step 7: Initialize Sample Data

Use Firebase Console to add this initial pricing config:

**Collection**: `pricingConfig`
**Document ID**: `default`

```json
{
  "baseFare": 150,
  "perKmRate": 60,
  "perMinRate": 5,
  "commissionPercent": 15,
  "vehicleTypes": {
    "car": {
      "name": "Car",
      "baseFare": 150,
      "perKmRate": 80,
      "perMinRate": 8
    },
    "tuk": {
      "name": "Tuk",
      "baseFare": 100,
      "perKmRate": 50,
      "perMinRate": 5
    },
    "bike": {
      "name": "Bike",
      "baseFare": 80,
      "perKmRate": 30,
      "perMinRate": 3
    }
  }
}
```

---

## Step 8: Test Phone Numbers (Optional for Development)

In **Authentication** → **Sign-in method** → **Phone**:
- Add test phone numbers for development
- Example: `+94771234567` with verification code `123456`

---

## Next Steps

1. ✅ Firebase project created
2. ✅ Services enabled
3. ✅ Apps registered
4. ✅ Security rules configured
5. ✅ Sample data added
6. 🔜 Google Maps API setup (see separate guide)
7. 🔜 Run the apps and test

---

## Important Notes

> [!WARNING]
> - The `google-services.json` files contain sensitive API keys
> - Never commit these files to public repositories
> - Add them to `.gitignore`

> [!TIP]
> - Use Firebase Console to monitor real-time database activity
> - Check Authentication tab to see registered users
> - Use Firestore tab to view and edit data during development

---

## Troubleshooting

**Problem**: "Default FirebaseApp is not initialized"
- **Solution**: Make sure `google-services.json` is in the correct location

**Problem**: "Phone authentication not working"
- **Solution**: Verify SHA-1 certificate is added in Firebase Console

**Problem**: "Permission denied" errors
- **Solution**: Check Firestore security rules are published

