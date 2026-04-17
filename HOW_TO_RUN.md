# HOW TO RUN THE gorider APPS

Quick guide to get started with the gorider system.

---

## ⚡ Quick Start

### Option 1: Run Without Firebase (UI Only)

You can run both apps immediately to see the UI without Firebase:

**Run Driver App:**
```bash
cd gorider_driver
flutter run
```

**Run Rider App:**
```bash
cd gorider_rider
flutter run
```

The apps will work with **sample data** and you can:
- ✅ Navigate through all screens
- ✅ See the UI design and layout
- ✅ Test the user experience
- ❌ Authentication won't work (no Firebase yet)
- ❌ Real-time features won't work

---

### Option 2: Full Setup with Firebase

For a complete working system:

#### Step 1: Set up Firebase (30 minutes)
Follow: [FIREBASE_SETUP.md](FIREBASE_SETUP.md)

#### Step 2: Set up Google Maps (20 minutes)  
Follow: [GOOGLE_MAPS_SETUP.md](GOOGLE_MAPS_SETUP.md)

#### Step 3: Run the Apps
```bash
# Driver App
cd gorider_driver
flutter pub get
flutter run

# Rider App  
cd gorider_rider
flutter pub get
flutter run

# Admin Panel (Web)
cd gorider_admin
flutter pub get
flutter run -d chrome
```

---

## 📱 Running on Different Devices

### Android Emulator
1. Open Android Studio
2. Start an emulator (AVD Manager)
3. Run `flutter run`

### Physical Device
1. Enable Developer Options on your phone
2. Enable USB Debugging
3. Connect via USB
4. Run `flutter run`

### iOS Simulator (Mac only)
```bash
open -a Simulator
flutter run
```

### Web Browser
```bash
flutter run -d chrome
```

---

## 🎮 Testing the Apps

### Driver App Test Flow

1. **Home Screen**
   - Toggle online/offline status
   - View today's earnings
   - See weekly summary
   - Read driver tips

2. **Earnings Screen**
   - View available balance
   - Check today/week/month earnings
   - See completed rides count
   - Average per ride

3. **Profile Screen**
   - View driver info and rating
   - Check vehicle information
   - Access documents

4. **Documents Screen**
   - View all verified documents
   - See achievements and badges
   - Access settings

### Rider App Test Flow

1. **Home Screen**
   - View map (placeholder)
   - Select pickup location
   - Select drop-off location
   - Get fare estimate
   - Choose vehicle type (Car/Tuk/Bike)
   - Request ride

2. **Ride History**
   - View past rides
   - See route details
   - Check fare paid

3. **Profile**
   - View user info
   - Access saved places
   - Payment methods
   - Help & support

---

## 🐛 Troubleshooting

### "No devices found"
```bash
flutter devices        # List available devices
flutter emulators      # List emulators
flutter emulators --launch <emulator_id>
```

### "Gradle build failed"
```bash
cd android
./gradlew clean
cd ..
flutter clean
flutter pub get
flutter run
```

### "Plugin not found"
```bash
flutter clean
flutter pub get
flutter run
```

### App crashes on startup
- Check `google-services.json` is in the correct location
- Verify Firebase configuration
- Ensure minSdkVersion is 21 or higher

---

## 🔄 Development Workflow

### Making Changes
1. Edit code files
2. Press `r` in terminal for hot reload
3. Press `R` for hot restart
4. Press `q` to quit

### Building for Release

**Android APK:**
```bash
flutter build apk --release
```
Output: `build/app/outputs/flutter-apk/app-release.apk`

**Android App Bundle:**
```bash
flutter build appbundle --release
```
Output: `build/app/outputs/bundle/release/app-release.aab`

---

## 📊 What Works Right Now

### ✅ Fully Functional (No Firebase Needed)
- Complete UI for all screens
- Navigation between screens
- Sample data display
- Forms and inputs
- Visual design and theming

### ⏳ Needs Firebase Setup
- Phone authentication
- Real-time database
- Cloud storage
- Push notifications

### ⏳ Needs Google Maps Setup
- Live map display
- Location search
- Route directions
- Distance calculation

---

## 💡 Tips

1. **Start without Firebase**: Run the apps first to see the UI, then add Firebase
2. **Use hot reload**: Press `r` after code changes for instant updates
3. **Check logs**: Look at the console output for errors
4. **Test thoroughly**: Try all screens and features
5. **Read setup guides**: FIREBASE_SETUP.md and GOOGLE_MAPS_SETUP.md are comprehensive

---

## 📞 Need Help?

Common commands:
```bash
flutter doctor          # System check
flutter clean           # Clean build
flutter pub get         # Get dependencies
flutter run --verbose   # Detailed output
```

---

**You can start testing the UI immediately! Just run:**
```bash
cd gorider_driver
flutter run
```

**Enjoy exploring gorider!** 🚕

