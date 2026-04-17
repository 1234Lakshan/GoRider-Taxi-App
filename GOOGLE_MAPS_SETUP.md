# Google Maps API Setup Guide for gorider

## Step 1: Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project named **gorider**
3. Enable billing (required for Maps API)

---

## Step 2: Enable Required APIs

In the Google Cloud Console, enable these APIs:

1. **Maps SDK for Android**
2. **Maps SDK for iOS**  
3. **Maps JavaScript API** (for web admin panel)
4. **Directions API**
5. **Distance Matrix API**
6. **Places API**
7. **Geocoding API**

### How to Enable:
1. Go to **APIs & Services** → **Library**
2. Search for each API above
3. Click **Enable** for each one

---

## Step 3: Create API Keys

### Create Android API Key
1. Go to **APIs & Services** → **Credentials**
2. Click **Create Credentials** → **API Key**
3. Name it: `gorider Android Key`
4. Click **Restrict Key**
5. Under **Application restrictions**:
   - Select **Android apps**
   - Click **Add an item**
   - Package name: `com.gorider.gorider_rider`
   - SHA-1 certificate fingerprint: (get from below)
   - Add another item for driver app: `com.gorider.gorider_driver`
6. Under **API restrictions**:
   - Select **Restrict key**
   - Choose all the APIs enabled above
7. Click **Save**

### Get SHA-1 Certificate:
```bash
cd gorider_rider/android
./gradlew signingReport

# Or on Windows:
gradlew.bat signingReport
```
Copy the SHA-1 from debug keystore.

### Create Web API Key (for Admin Panel)
1. Create another API key
2. Name it: `gorider Web Key`
3. Under **Application restrictions**:
   - Select **HTTP referrers**
   - Add: `localhost:*` (for development)
   - Add your production domain when ready
4. Under **API restrictions**:
   - Restrict to: Maps JavaScript API, Geocoding API
5. Click **Save**

---

## Step 4: Add API Keys to Apps

### For Rider App

Edit `gorider_rider/android/app/src/main/AndroidManifest.xml`:
```xml
<manifest ...>
    <application ...>
        <!-- Google Maps API Key -->
        <meta-data
            android:name="com.google.android.geo.API_KEY"
            android:value="YOUR_ANDROID_API_KEY"/>
        
        <!-- Existing code -->
    </application>
</manifest>
```

### For Driver App

Edit `gorider_driver/android/app/src/main/AndroidManifest.xml`:
```xml
<manifest ...>
    <application ...>
        <!-- Google Maps API Key -->
        <meta-data
            android:name="com.google.android.geo.API_KEY"
            android:value="YOUR_ANDROID_API_KEY"/>
        
        <!-- Existing code -->
    </application>
</manifest>
```

### For Admin Panel (Web)

Edit `gorider_admin/web/index.html`:
```html
<head>
    <!-- Existing code -->
    <script src="https://maps.googleapis.com/maps/api/js?key=YOUR_WEB_API_KEY&libraries=places"></script>
</head>
```

---

## Step 5: Add Permissions

### Android Permissions

Both Rider and Driver apps need these permissions in `AndroidManifest.xml`:

```xml
<manifest ...>
    <!-- Internet Permission -->
    <uses-permission android:name="android.permission.INTERNET"/>
    
    <!-- Location Permissions -->
    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION"/>
    <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION"/>
    <uses-permission android:name="android.permission.ACCESS_BACKGROUND_LOCATION"/>
    
    <!-- Existing application tag -->
    <application ...>
</manifest>
```

---

## Step 6: API Usage Limits (Important for Cost Control)

### Set Daily Quotas

To avoid unexpected charges:

1. Go to **APIs & Services** → **Quotas**
2. For each API, set daily quota limits:
   - **Maps SDK for Android**: 25,000 requests/day
   - **Directions API**: 2,500 requests/day  
   - **Distance Matrix API**: 2,500 requests/day
   - **Places API**: 1,000 requests/day
   - **Geocoding API**: 2,500 requests/day

### Enable Billing Alerts

1. Go to **Billing** → **Budgets & alerts**
2. Create a budget alert
3. Set threshold amounts (e.g., $10, $50, $100)

---

## Step 7: Test the Integration

### Test Map Display
Run the Rider or Driver app and verify:
- ✅ Map loads correctly
- ✅ Current location is shown
- ✅ Map can be panned and zoomed

### Test Places Autocomplete
- ✅ Search for "Colombo Fort"
- ✅ Suggestions appear
- ✅ Selecting a place shows coordinates

### Test Directions
- ✅ Set pickup: Colombo Fort
- ✅ Set drop: Nugegoda
- ✅ Route is drawn on map
- ✅ Distance and duration calculated

---

## Important Notes

> [!WARNING]
> **API Key Security**
> - Never commit API keys to public repositories
> - Use environment variables or secret management
> - Restrict keys to specific apps/domains
> - Monitor usage regularly in Google Cloud Console

> [!IMPORTANT]
> **Billing**
> - Google Maps requires a billing account
> - Free tier: $200 credit per month
> - Monitor usage to avoid unexpected charges
> - Set up billing alerts IMMEDIATELY

> [!TIP]
> **Sri Lankan Locations**
> - Test with local places: Colombo, Kandy, Galle
> - Verify address names are accurate
> - Check traffic data availability
> - Test during different times for traffic updates

---

## Cost Optimization Tips

1. **Cache Results**: Store frequently requested routes and distances
2. **Batch Requests**: Combine multiple distance calculations
3. **Use Static Maps**: For history/receipts instead of dynamic maps
4. **Limit Autocomplete**: Add debouncing to search inputs
5. **Optimize Zoom Levels**: Don't load unnecessary map tiles

---

## Pricing Reference (as of 2024)

| API | Free Tier | Cost After |
|-----|-----------|------------|
| Maps SDK | $200/month credit | $7 per 1000 loads |
| Directions API | Free up to credit | $5 per 1000 requests |
| Distance Matrix | Free up to credit | $5 per 1000 requests |
| Places API | Free up to credit | $17 per 1000 requests |

> The $200/month free credit covers approximately:
> - 28,500 map loads
> - 40,000 directions requests  
> - 40,000 distance matrix requests

---

## Troubleshooting

**Problem**: Map shows "For development purposes only"
- **Solution**: Check billing is enabled in Google Cloud

**Problem**: "This API key is not authorized"
- **Solution**: Verify package name and SHA-1 in key restrictions

**Problem**: Places autocomplete not working
- **Solution**: Ensure Places API is enabled and key has access

**Problem**: No route showing
- **Solution**: Check Directions API is enabled

---

## Next Steps

After completing this setup:
1. ✅ Test all map features in both apps
2. ✅ Verify API costs in Google Cloud Console
3. ✅ Set up monitoring and alerts
4. 🔜 Implement actual Google Maps in the apps
5. 🔜 Add real-time driver location tracking

