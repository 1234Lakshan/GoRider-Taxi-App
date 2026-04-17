# gorider Cloud Functions

Firebase Cloud Functions that handle server-side business logic for the gorider ride-sharing platform.

## Functions Overview

### 1. `onRideCompleted` (Firestore Trigger)
**Trigger:** When a ride document's status changes to "completed"

**What it does:**
- Updates driver's `totalEarnings` (fare - 10% commission + tips)
- Increments driver's `totalRides` count
- Updates driver's `rating` (weighted average)
- Creates an `earnings` record for audit trail
- Updates ride document with final `commission` and `driverEarnings`

### 2. `getDriverEarnings` (Callable Function)
**Purpose:** Get driver's earnings summary for a period

**Parameters:**
```json
{
  "driverId": "driver-id",
  "period": "today" | "week" | "month" | "all"
}
```

**Returns:** Summary with totalFare, totalTips, totalCommission, totalEarnings, rideCount, and last 20 rides

### 3. `submitRideRating` (Callable Function)
**Purpose:** Submit rating after ride completion

**Parameters:**
```json
{
  "rideId": "ride-id",
  "riderRating": 4.5,  // Rating from rider to driver
  "driverRating": 5,   // Rating from driver to rider
  "tip": 100,          // Optional tip amount
  "feedback": "Great ride!"
}
```

### 4. `requestWithdrawal` (Callable Function)
**Purpose:** Driver requests to withdraw earnings

**Parameters:**
```json
{
  "driverId": "driver-id",
  "amount": 5000,
  "bankDetails": { "bank": "BOC", "account": "1234567890" }
}
```

### 5. `processWithdrawal` (Callable Function - Admin)
**Purpose:** Admin approves/rejects withdrawal requests

**Parameters:**
```json
{
  "withdrawalId": "withdrawal-id",
  "action": "approved" | "rejected",
  "note": "Optional admin note"
}
```

### 6. `getPlatformStats` (Callable Function - Admin)
**Purpose:** Get platform-wide statistics for admin dashboard

**Returns:** totalDrivers, totalRiders, totalRides, todayRides, todayRevenue, todayCommission

---

## Deployment

### Prerequisites
1. Firebase CLI installed: `npm install -g firebase-tools`
2. Logged in: `firebase login`
3. Blaze (Pay-as-you-go) plan enabled on Firebase project

### Deploy Functions
```bash
cd "c:\Users\Lakshan Janith\Desktop\gorider Figma"
firebase deploy --only functions
```

### Deploy Firestore Rules
```bash
firebase deploy --only firestore:rules
```

### Deploy Everything
```bash
firebase deploy
```

---

## Testing Locally

### Start Firebase Emulator
```bash
cd "c:\Users\Lakshan Janith\Desktop\gorider Figma\functions"
npm run serve
```

This starts the Functions emulator at `http://localhost:5001`

---

## Database Schema Updates

### New Collections Created by Functions

#### `earnings` Collection
```javascript
{
  driverId: string,
  rideId: string,
  riderId: string,
  fare: number,
  tip: number,
  commission: number,
  driverEarnings: number,
  riderRating: number,
  vehicleType: string,
  pickupLocation: string,
  dropoffLocation: string,
  completedAt: Timestamp,
  createdAt: Timestamp
}
```

#### `withdrawals` Collection
```javascript
{
  driverId: string,
  driverName: string,
  amount: number,
  bankDetails: object,
  status: "pending" | "approved" | "rejected" | "completed",
  requestedAt: Timestamp,
  processedAt: Timestamp,
  adminNote: string,
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

### Updated Fields on `drivers` Collection
- `totalEarnings`: number (auto-updated on ride completion)
- `totalRides`: number (auto-incremented on ride completion)
- `rating`: number (weighted average rating)
- `ratingCount`: number (total number of ratings)
- `lastRideAt`: Timestamp
- `withdrawnAmount`: number (total withdrawn)
- `pendingWithdrawal`: number (pending withdrawal amount)

### Updated Fields on `rides` Collection
- `commission`: number (platform commission amount)
- `driverEarnings`: number (driver's net earnings)
- `tip`: number (tip from rider)
- `riderRating`: number (rating given by rider to driver)
- `driverRating`: number (rating given by driver to rider)
- `feedback`: string (rider's feedback)
- `processedAt`: Timestamp

---

## Commission Configuration

The commission rate is currently set to **10%** in the `onRideCompleted` function.

To change this, edit line 72 in `functions/src/index.ts`:
```typescript
const commissionRate = 0.10; // 10% commission
```

For dynamic commission rates, consider creating a `settings` collection in Firestore and reading the rate from there.

---

## Calling Functions from Flutter

### Add Cloud Functions package
```yaml
# pubspec.yaml
dependencies:
  cloud_functions: ^5.0.0
```

### Call a Function
```dart
import 'package:cloud_functions/cloud_functions.dart';

final functions = FirebaseFunctions.instance;

// Get driver earnings
Future<Map<String, dynamic>> getDriverEarnings(String driverId, String period) async {
  final callable = functions.httpsCallable('getDriverEarnings');
  final result = await callable.call({
    'driverId': driverId,
    'period': period, // 'today', 'week', 'month', 'all'
  });
  return result.data;
}

// Submit rating
Future<void> submitRating(String rideId, double rating, {int? tip}) async {
  final callable = functions.httpsCallable('submitRideRating');
  await callable.call({
    'rideId': rideId,
    'riderRating': rating,
    'tip': tip,
  });
}

// Request withdrawal
Future<void> requestWithdrawal(String driverId, int amount) async {
  final callable = functions.httpsCallable('requestWithdrawal');
  final result = await callable.call({
    'driverId': driverId,
    'amount': amount,
  });
  print(result.data['message']);
}
```

---

## Troubleshooting

### "PERMISSION_DENIED" Error
- Ensure the user is authenticated
- Check Firestore security rules are deployed: `firebase deploy --only firestore:rules`

### Functions Not Triggering
- Verify the function is deployed: `firebase functions:list`
- Check Firebase Console → Functions → Logs for errors

### Local Testing Issues
- Make sure you're using the emulator: `firebase emulators:start`
- In Flutter, connect to emulator:
  ```dart
  FirebaseFunctions.instance.useFunctionsEmulator('localhost', 5001);
  ```

