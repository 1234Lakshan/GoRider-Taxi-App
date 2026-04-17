# 🚕 gorider - Ride Hailing System

A complete PickMe/Uber style ride-hailing platform built for the Sri Lankan market, featuring separate apps for customers (riders) and drivers, plus a web-based admin panel.

## 📱 Project Components

### 1. **gorider Rider App** (Customer App)
Flutter mobile app for customers to book rides, track drivers, and manage their profile.

**Features:**
- 📍 Google Maps integration with current location
- 🔍 Location search (pickup & drop-off)
- 💰 Real-time fare estimation
- 🚗 Multiple vehicle types (Car, Tuk, Bike)
- 📊 Ride history with full details
- 👤 User profile management
- 📞 Phone OTP authentication

### 2. **gorider Driver App**
Flutter mobile app for drivers to accept rides, navigate, and track earnings.

**Features:**
- 🟢 Online/Offline toggle
- 💵 Earnings dashboard (Today/Week/Month)
- 🏦 Withdraw to bank functionality
- 📜 Complete ride history
- ⭐ Rating and achievements system
- 📄 Document verification (License, Registration, Insurance, Police Report)
- 💡 Driver tips (peak hours, demand areas)
- 🚗 Vehicle information management

### 3. **gorider Admin Panel** (Web)
Web application for system administrators to manage the platform.

**Features:**
- 👥 Driver verification and management
- 📊 Live ride monitoring
- 💰 Pricing configuration
- 📈 Analytics and reports
- 🔧 System settings

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: Flutter 3.x
- **Languages**: Dart
- **UI**: Material Design 3
- **Fonts**: Google Fonts (Inter)

### Backend
- **Authentication**: Firebase Authentication (Phone OTP)
- **Database**: Cloud Firestore
- **Real-time**: Firebase Realtime Database
- **Storage**: Firebase Cloud Storage  
- **Functions**: Firebase Cloud Functions
- **Messaging**: Firebase Cloud Messaging (FCM)

### Maps & Location
- **Maps**: Google Maps SDK
- **Directions**: Google Directions API
- **Places**: Google Places API
- **Distance**: Google Distance Matrix API
- **Geocoding**: Google Geocoding API

---

## 📂 Project Structure

```
gorider Figma/
├── gorider_rider/          # Customer app
│   ├── lib/
│   │   ├── screens/       # All UI screens
│   │   ├── theme/         # App theme and colors
│   │   └── main.dart      # App entry point
│   └── pubspec.yaml
│
├── gorider_driver/         # Driver app  
│   ├── lib/
│   │   ├── screens/       # All UI screens
│   │   ├── models/        # Data models
│   │   ├── theme/         # App theme and colors
│   │   └── main.dart      # App entry point
│   └── pubspec.yaml
│
├── gorider_admin/          # Admin web panel
│   ├── lib/
│   │   ├── screens/       # All UI screens
│   │   └── main.dart
│   └── pubspec.yaml
│
├── FIREBASE_SETUP.md      # Firebase configuration guide
├── GOOGLE_MAPS_SETUP.md   # Google Maps API setup guide
└── README.md              # This file
```

---

## 🚀 Getting Started

### Prerequisites

1. **Flutter SDK**: Install Flutter 3.0 or higher
   ```bash
   flutter --version
   ```

2. **Firebase Project**: Create a Firebase project
   - See [FIREBASE_SETUP.md](FIREBASE_SETUP.md)

3. **Google Maps API**: Enable Google Maps APIs
   - See [GOOGLE_MAPS_SETUP.md](GOOGLE_MAPS_SETUP.md)

### Installation

#### 1. Clone/Navigate to the Project
```bash
cd "C:\Users\Lakshan Janith\Desktop\gorider Figma"
```

#### 2. Install Dependencies

**For Rider App:**
```bash
cd gorider_rider
flutter pub get
```

**For Driver App:**
```bash
cd gorider_driver
flutter pub get
```

**For Admin Panel:**
```bash
cd gorider_admin
flutter pub get
```

#### 3. Configure Firebase
- Follow the steps in [FIREBASE_SETUP.md](FIREBASE_SETUP.md)
- Add `google-services.json` to both mobile apps

#### 4. Configure Google Maps
- Follow the steps in [GOOGLE_MAPS_SETUP.md](GOOGLE_MAPS_SETUP.md)
- Add API keys to AndroidManifest.xml

### Running the Apps

#### Run Rider App
```bash
cd gorider_rider
flutter run
```

#### Run Driver App
```bash
cd gorider_driver
flutter run
```

#### Run Admin Panel (Web)
```bash
cd gorider_admin
flutter run -d chrome
```

---

## 🎨 Design System

### Color Palette
- **Primary Blue**: `#2563EB`
- **Success Green**: `#10B981`
- **Warning Yellow**: `#FBBF24`
- **Danger Red**: `#EF4444`
- **Background**: `#F9FAFB`

### Typography
- **Font Family**: Inter (Google Fonts)
- **Heading**: Bold, 20-24px
- **Body**: Regular/Medium, 14-16px
- **Caption**: Regular, 12px

### Components
- Rounded corners (8-12px)
- Card shadows for depth
- Consistent padding (16-20px)
- Icon + Text combinations
- Status badges (verified, online, etc.)

---

## 📱 App Screenshots

### Driver App
The driver app includes:
- **Home Screen**: Online/offline toggle, earnings cards, driver tips
- **Earnings Page**: Balance display, withdrawal functionality, tabbed earnings breakdown
- **Profile**: Driver info, rating, vehicle details, verified documents
- **Documents**: All driver documents with verification status and achievements
- **Ride History**: List of completed rides with earnings

---

## 🔧 Configuration

### Firebase Collections Structure

```
users/
  - {userId}
    - type: 'rider' | 'driver' | 'admin'
    - phone, name, email, status

drivers/
  - {driverId}
    - userId, rating, totalRides
    - status, isOnline, currentLocation
    - vehicleInfo, documents, earnings

rides/
  - {rideId}
    - riderId, driverId, status
    - pickupLocation, dropLocation
    - fare, distance, duration
    - timestamps

pricingConfig/
  - baseFare, rates, commission
  - vehicleTypes

earnings/
  - {driverId}
    - availableBalance, totalEarnings
    - withdrawals, dailyEarnings
```

### Pricing Configuration

Default pricing (in LKR):
- **Car**: Base Rs 150 + Rs 80/km + Rs 8/min
- **Tuk**: Base Rs 100 + Rs 50/km + Rs 5/min  
- **Bike**: Base Rs 80 + Rs 30/km + Rs 3/min
- **Commission**: 15% to platform

---

## 🧪 Testing

### Test the Rider App
1. Open the app
2. Allow location permissions
3. Select pickup and drop-off locations
4. Get fare estimate
5. Choose vehicle type
6. Request ride

### Test the Driver App
1. Open the app
2. Toggle online status
3. View earnings dashboard
4. Check ride history
5. View profile and documents

---

## 🚀 Deployment

### Android Build

**Rider App:**
```bash
cd gorider_rider
flutter build apk --release
```

**Driver App:**
```bash
cd gorider_driver
flutter build apk --release
```

Output: `build/app/outputs/flutter-apk/app-release.apk`

### Web Build (Admin Panel)
```bash
cd gorider_admin
flutter build web --release
```

Deploy the `build/web` folder to Firebase Hosting or your web server.

---

## 📊 Features Roadmap

### ✅ Completed (MVP)
- [x] Driver app with all core screens
- [x] Rider app with booking flow
- [x] Firebase integration setup
- [x] Google Maps integration setup
- [x] Earnings tracking
- [x] Document verification UI
- [x] Ride history
- [x] Profile management

### 🚧 In Progress
- [ ] Real-time Google Maps integration
- [ ] Firebase Cloud Functions
- [ ] Phone OTP authentication
- [ ] Admin panel

### 📋 Planned
- [ ] Real-time driver tracking
- [ ] In-app chat
- [ ] Payment gateway integration
- [ ] Push notifications
- [ ] Ratings and reviews
- [ ] Promo codes and discounts
- [ ] Driver heat maps
- [ ] Advanced analytics

---

## 💡 Development Tips

### Hot Reload
While running the app, press `r` to hot reload or `R` to hot restart.

### Debugging
```bash
flutter doctor          # Check Flutter installation
flutter clean           # Clean build files
flutter pub get         # Reinstall dependencies
```

### Common Issues

**Issue**: "Null check operator used on a null value"
- **Solution**: Ensure Firebase is properly initialized

**Issue**: "MissingPluginException"
- **Solution**: Run `flutter clean && flutter pub get`

**Issue**: Map not displaying
- **Solution**: Check API key is correctly added to AndroidManifest.xml

---

## 🌍 Localization

The app is designed for the Sri Lankan market:
- **Phone format**: +94 XXX XXX XXX
- **Currency**: LKR (Rs)
- **Distance**: Kilometers
- **Places**: Colombo, Nugegoda, Mount Lavinia, etc.

---

## 📝 License

This project is developed for educational and commercial purposes.

---

## 👥 Contributors

- **Developer**: Lakshan Janith
- **Project**: gorider Ride-Hailing System
- **Date**: January 2026

---

## 📞 Support

For issues, questions, or contributions:
- Create an issue in the project repository
- Contact the development team

---

## 🎯 Next Steps

1. ✅ Set up Firebase (see FIREBASE_SETUP.md)
2. ✅ Configure Google Maps (see GOOGLE_MAPS_SETUP.md)
3. 🔜 Run the apps and test features
4. 🔜 Complete Firebase Cloud Functions
5. 🔜 Deploy to production

---

**Built with ❤️ using Flutter**

