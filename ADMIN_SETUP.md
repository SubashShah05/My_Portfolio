# Admin Edit Mode Setup Guide

This portfolio now includes a secure admin panel that allows you to edit your portfolio content without touching the code.

## Quick Setup (5 minutes)

### 1. Generate Admin Credentials

Run the setup script:

```bash
node scripts/setup-admin.js
```

This script will:
- Ask for your admin email
- Ask for your admin password
- Generate a secure password hash
- Create a `.env.local` file with all necessary credentials

**Example:**
```
Email: admin@example.com
Password: YourSecurePassword123
```

### 2. Start the Development Server

```bash
npm run dev
```

### 3. Access the Admin Panel

Navigate to: `http://localhost:3000/admin`

Login with your credentials.

### 4. Edit Your Portfolio

Once logged in:
- Click the **Edit** button in the top-right corner
- Click on any section (Hero, About, Skills, etc.) to edit
- Make changes inline
- Click **Save** to persist changes to the database
- Click **Logout** when done

## Features

### ✅ Admin Features
- **Secure Login**: Email and password authentication with JWT tokens
- **Edit Mode**: Toggle edit mode on/off with authentication
- **Inline Editing**: Edit all portfolio sections without leaving the page
- **Real-time Save**: Save changes with loading states and toast notifications
- **Session Management**: Logout and clear session safely

### ✅ Security
- Admin panel protected with authentication
- Unauthorized users cannot see edit controls
- Save operations require valid JWT token
- Credentials stored securely in environment variables
- Passwords are hashed with bcryptjs (10 salt rounds)

### ✅ Data Persistence
- All changes are persisted to the file system (by default)
- Can be easily switched to MongoDB by updating `MONGODB_URI`
- Portfolio data survives server restarts
- Auto-loads previous state on page refresh

### ✅ User Experience
- Smooth edit mode toggle
- Toast notifications for save status
- Prevents duplicate save requests
- Error handling with user-friendly messages
- Loading states during save operations

## File Structure

```
my-portfolio/
├── app/
│   ├── admin/
│   │   └── page.tsx                 # Admin login page
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/route.ts       # Login endpoint
│   │   │   ├── logout/route.ts      # Logout endpoint
│   │   │   └── verify/route.ts      # Token verification
│   │   └── portfolio/route.ts       # Protected portfolio endpoint
│   ├── layout.tsx                   # Updated with ToastProvider
│   └── page.tsx
├── components/
│   ├── editor/
│   │   └── portfolio-editor.tsx     # Edit mode component (updated)
│   ├── sections/                    # Portfolio sections (unchanged)
│   └── ui/
│       ├── toast-provider.tsx       # Toast notification provider
│       └── ...
├── lib/
│   ├── auth.ts                      # JWT and password utilities
│   ├── auth-middleware.ts           # Request authentication middleware
│   ├── mongodb.ts                   # MongoDB connection (optional)
│   ├── portfolio-content.ts         # Interfaces and defaults
│   └── ...
├── data/
│   └── portfolio.json               # Portfolio data (file-based storage)
├── scripts/
│   └── setup-admin.js               # Admin credentials setup script
├── .env.local                       # Environment variables (created by setup script)
└── .env.local.example              # Example environment file
```

## Environment Variables

The setup script creates a `.env.local` file with these variables:

```env
# JWT Secret (auto-generated or custom)
JWT_SECRET=your_secure_jwt_secret

# Admin Credentials
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD_HASH=bcrypt_hashed_password

# Optional: MongoDB URI (leave as-is for JSON storage)
MONGODB_URI=mongodb+srv://...

# Application URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## How It Works

### Authentication Flow

1. User visits `/admin`
2. Enters email and password
3. Frontend sends credentials to `/api/auth/login`
4. Backend validates credentials against environment variables
5. If valid, server generates JWT token and sets httpOnly cookie
6. Token is stored in localStorage for client-side API calls
7. Token is sent with save requests to `/api/portfolio`

### Edit Mode Flow

1. User clicks "Edit" button (visible only if logged in)
2. Edit mode enables, edit buttons appear on sections
3. User clicks section to edit
4. Edit panel opens in side drawer
5. User makes changes (auto-saved to component state, NOT database)
6. User clicks "Save" to persist to database via `/api/portfolio`
7. Toast notification shows save status
8. User clicks "Done" to exit edit mode

### Data Storage

**Default (File-based):**
- Portfolio data stored in `data/portfolio.json`
- No database setup required
- Perfect for development and small sites

**MongoDB (Optional):**
- Update `MONGODB_URI` in `.env.local`
- Uncomment MongoDB code in API routes
- Data persisted to MongoDB cluster

## Troubleshooting

### Login Issues
- Ensure email matches `ADMIN_EMAIL` in `.env.local`
- Check password is correct
- Verify `.env.local` file exists

### Save Failures
- Check network tab for 401 errors (token expired)
- Clear browser cache and localStorage
- Re-login to get fresh token
- Verify JWT_SECRET hasn't changed

### Edit Mode Not Working
- Check browser console for errors
- Ensure you're logged in (look for Edit button)
- Try refresh page to reload authentication state
- Check that cookies are enabled

### Port Already in Use
```bash
# Kill process on port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux:
lsof -ti:3000 | xargs kill -9
```

## Security Best Practices

1. **Change Default Credentials**
   - Run setup script and create strong password
   - Never commit `.env.local` to git

2. **Use HTTPS in Production**
   - Deploy with HTTPS enabled
   - Set `NODE_ENV=production`

3. **Rotate JWT Secret**
   - Change `JWT_SECRET` periodically
   - This invalidates all existing tokens

4. **Monitor Access Logs**
   - Keep track of login attempts
   - Consider adding rate limiting in production

5. **.gitignore Setup**
   ```
   # Ensure these are ignored:
   .env.local
   .env.local.backup
   node_modules/
   .next/
   ```

## Advanced Configuration

### Adding Rate Limiting

In `app/api/auth/login/route.ts`:

```typescript
import rateLimit from "express-rate-limit";

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 attempts
  message: "Too many login attempts",
});
```

### Using MongoDB

Update `app/api/portfolio/route.ts`:

```typescript
import { connectToDatabase, getDatabase } from "@/lib/mongodb";

// In GET handler:
const db = await connectToDatabase();
const portfolio = await db.collection("portfolio").findOne({});

// In POST handler:
const db = await connectToDatabase();
await db.collection("portfolio").updateOne({}, { $set: content });
```

### Custom Logout Redirect

In `components/editor/portfolio-editor.tsx`:

```typescript
const logout = async () => {
  // ... logout logic
  router.push("/login"); // or your custom redirect
};
```

## Support & Issues

If you encounter any issues:

1. Check the troubleshooting section above
2. Review browser console for error messages
3. Check server logs in terminal
4. Verify all environment variables are set
5. Make sure all dependencies are installed (`npm install`)

## Production Deployment

### Vercel

```bash
# Set environment variables in Vercel dashboard:
ADMIN_EMAIL=your_email@example.com
ADMIN_PASSWORD_HASH=your_bcrypt_hash
JWT_SECRET=your_jwt_secret
MONGODB_URI=your_mongodb_connection_string
```

### Other Platforms

1. Set environment variables via platform UI
2. Deploy normally: `npm run build && npm start`
3. Test login at `/admin`
4. Verify save functionality works

## Support

For issues or questions, refer to:
- [Next.js Documentation](https://nextjs.org/docs)
- [JWT Best Practices](https://tools.ietf.org/html/rfc7519)
- [MongoDB Documentation](https://docs.mongodb.com)
- [Sonner Toast Documentation](https://sonner.emilkowal.ski)
