# MongoDB Atlas Connection Fix

## Issue
Your IP address is not whitelisted in MongoDB Atlas.

## Solution Steps:

1. **Go to MongoDB Atlas Dashboard**
   - Visit: https://cloud.mongodb.com/
   - Login with your credentials

2. **Navigate to Network Access**
   - Click "Network Access" in the left sidebar
   - Click "Security" → "Network Access"

3. **Add Your IP Address**
   - Click "ADD IP ADDRESS"
   - Click "ADD CURRENT IP ADDRESS" 
   - Or manually add: 0.0.0.0/0 (allows all IPs - development only)

4. **Confirm Access**
   - Click "Confirm"
   - Wait 1-2 minutes for changes to take effect

## Alternative: Use Local MongoDB
If Atlas doesn't work, install MongoDB locally:
```
MONGODB_URI=mongodb://localhost:27017/hospital_management
```

## Test Connection
Run: `node test-mongo.js` to verify connection works.