# Mohd Shaibaaz — Portfolio

Next.js 14 (App Router) + TypeScript + Tailwind CSS.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Admin dashboard (CRUD)

Open `/admin` (or the "Admin" link in the navbar). Default passcode: `admin123`.
Set your own in `.env.local`:

```
NEXT_PUBLIC_ADMIN_PASSCODE=your-passcode
```

From the dashboard you can add, edit and delete projects, skills, experience,
education, certifications, and your profile/contact details.

### Where is data stored?

Edits are saved in **your browser's localStorage**. That means:

- You see your changes immediately on your device.
- Other visitors see the defaults in `lib/defaultData.ts`.
- To publish changes for everyone: Admin → Backup → Export JSON, then copy the
  values into `lib/defaultData.ts` and redeploy (Vercel/Netlify).

The passcode is a client-side gate, not real security. For multi-device or
public editing, connect a database (e.g. Supabase) and server-side auth.

## Add your links

Set GitHub / LinkedIn URLs in Admin → Profile, and Live Demo / GitHub URLs
for each project in Admin → Projects.
