# Razorpay Payment Integration - Setup Guide

## Fixing "Invalid" Payment Error

If you're getting an "invalid" error when trying to make payments, here are the common causes and solutions:

### 1. **Test Mode vs Live Mode**

**Issue:** You're using test credentials but trying to use real payment methods.

**Solution:**
- **For Testing:** Use Razorpay's test mode with test card numbers
  - Test Card: `4111 1111 1111 1111`
  - CVV: Any 3 digits (e.g., `123`)
  - Expiry: Any future date (e.g., `12/25`)
  - Name: Any name
  
- **For Production:** Switch to live mode in Razorpay Dashboard
  - Go to Razorpay Dashboard → Settings → API Keys
  - Switch from "Test Mode" to "Live Mode"
  - Use the Live Key ID and Key Secret

### 2. **Account Not Activated**

**Issue:** Your Razorpay account needs to be activated.

**Solution:**
- Complete KYC verification in Razorpay Dashboard
- Add business details and bank account
- Wait for account activation approval

### 3. **Payment Methods Not Enabled**

**Issue:** Specific payment methods (UPI, Cards, etc.) might not be enabled.

**Solution:**
- Go to Razorpay Dashboard → Settings → Payment Methods
- Enable the payment methods you want to accept (Cards, UPI, Net Banking, etc.)

### 4. **Wrong API Credentials**

**Issue:** Using incorrect Key ID or Key Secret.

**Solution:**
- Verify your `.env.local` file has correct credentials:
  ```
  RAZORPAY_KEY_ID=your_actual_key_id
  RAZORPAY_KEY_SECRET=your_actual_key_secret
  ```
- Make sure there are no extra spaces or quotes
- Restart your dev server after updating `.env.local`

### 5. **Network/CORS Issues**

**Issue:** Localhost or network restrictions.

**Solution:**
- Ensure you're using `http://localhost:3000` (not IP address)
- Check Razorpay Dashboard → Settings → Webhooks for allowed domains
- For production, add your domain to allowed origins

## Adding Custom Logo/Image

### Step 1: Add Your Logo

Place your logo file in the `public` folder:
- Recommended format: PNG or JPG
- Recommended size: 128x128px or larger (square aspect ratio works best)
- File name: `logo.png` (or any name you prefer)

### Step 2: Update the Component

In `app/components/PaymentButton.tsx`, update the `logoUrl` variable:

```typescript
// Option 1: Use image from public folder
const logoUrl = '/logo.png'; // Your logo in public/logo.png

// Option 2: Use external URL
const logoUrl = 'https://your-domain.com/logo.png';

// Option 3: No logo (use Razorpay default)
const logoUrl = undefined;
```

### Step 3: Verify

- The logo should appear in the Razorpay checkout popup
- Make sure the image URL is publicly accessible
- Use HTTPS URLs for production

## Testing Payments

### Test Mode Cards:
- **Success Card:** `4111 1111 1111 1111`
- **Failure Card:** `5104 0600 0000 0008`
- **CVV:** Any 3 digits
- **Expiry:** Any future date

### Test UPI IDs:
- `success@razorpay` - Always succeeds
- `failure@razorpay` - Always fails

## Important Notes

1. **Never commit `.env.local`** to version control
2. **Key ID** is safe to expose on client side
3. **Key Secret** must NEVER be exposed - keep it server-side only
4. Use test mode for development, live mode for production
5. Verify signature on server side for production (security best practice)

## Need Help?

- Razorpay Documentation: https://razorpay.com/docs/
- Razorpay Support: https://razorpay.com/support/

