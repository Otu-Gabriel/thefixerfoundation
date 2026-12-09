# The Fixer Foundation

Website for The Fixer Foundation, East Legon, Accra. Visitors can read about the work, volunteer, and donate in Ghana cedis through Paystack. Staff update the site and the public accounts from the admin dashboard.

## Run locally

1. Copy `.env.example` to `.env` and fill in Postgres, `AUTH_SECRET`, Paystack, and Cloudinary.
2. Create the database, then:

```bash
npm install
npx prisma db push
npx prisma db seed
npm run dev
```

Open http://localhost:3000. The admin dashboard is at http://localhost:3000/admin.

The seed creates `admin@thefixerfoundation.org`. The password is `ADMIN_SEED_PASSWORD` in `.env`. Change it after the first sign-in.

`npm run images:cloudinary` uploads existing image URLs into the `fixer-foundation` Cloudinary folder.

## Paystack

Donations use the redirect flow. For a live site, set the Paystack webhook to `https://your-domain/api/paystack/webhook`.
