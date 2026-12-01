# Mohanavelan S — Engineering Portfolio (`mvdev.in`)

Personal engineering portfolio of Mohanavelan S. Full-stack applications, AI/ML models, offline-first systems, and automation platforms.

- **Production Domain**: `https://mvdev.in`
- **Repository**: `https://github.com/mohanavelan-s/portfolio-mv`
- **Frontend Stack**: React 19, TypeScript, Vite, Tailwind CSS, Motion
- **SEO & Discovery**: Build-time static route pre-rendering (`scripts/generate-static-pages.ts`), XML sitemap, `robots.txt`, and Schema.org JSON-LD
- **Serverless API**: Vercel Serverless Functions (Node.js runtime)
- **Email Delivery**: Resend Node.js SDK

---

## Local Development

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

3. **Run local development server**:
   ```bash
   npm run dev
   ```

4. **Run test suite**:
   ```bash
   npm test
   ```

5. **Type check & production build**:
   ```bash
   npm run lint
   npm run build
   ```

---

## Contact Form Email Delivery Setup (Resend + Vercel)

The portfolio contact form at `/contact` submits to the serverless endpoint `POST /api/contact`, which validates inputs, enforces abuse prevention, and dispatches the inquiry to `mohanavelandev@gmail.com` via Resend.

### 1. Create a Resend Account
- Sign up at [https://resend.com](https://resend.com).

### 2. Verify Sending Domain or Sender Identity
- In the Resend Dashboard, navigate to **Domains** -> **Add Domain** (e.g., `mvdev.in`).
- Resend will provide specific DNS records (DKIM, SPF/MX) required to verify domain ownership.
- Add these DNS records in your DNS manager (e.g., Cloudflare) exactly as provided in your Resend dashboard.
- *Note for testing:* Prior to domain verification, Resend permits sending testing messages to your own account email using the default sandbox sender: `onboarding@resend.dev`.

### 3. Generate a Resend API Key
- In the Resend Dashboard, navigate to **API Keys** -> **Create API Key**.
- Set permissions to **Sending access** and copy the private key (starts with `re_...`).

### 4. Configure Local Environment (`.env.local`)
Add the following to your `.env.local` file:
```env
RESEND_API_KEY="re_your_api_key_here"
CONTACT_TO_EMAIL="mohanavelandev@gmail.com"
CONTACT_FROM_EMAIL="Mohanavelan S <contact@mvdev.in>"
```
*(If using the sandbox sender before domain verification, use `CONTACT_FROM_EMAIL="onboarding@resend.dev"`).*

### 5. Configure Vercel Project Settings
To enable email delivery in production on `mvdev.in`:
1. Go to your [Vercel Dashboard](https://vercel.com) -> Select the **mohanavelan-s-portfolio** project.
2. Navigate to **Settings** -> **Environment Variables**.
3. Add the following variables for **Production** and **Preview** environments:
   - `RESEND_API_KEY`: Your private Resend key (`re_...`)
   - `CONTACT_TO_EMAIL`: `mohanavelandev@gmail.com`
   - `CONTACT_FROM_EMAIL`: Your verified sender (e.g., `Mohanavelan S <contact@mvdev.in>` or `onboarding@resend.dev`)
4. *(Optional — Distributed Rate Limiting)*: If you use Upstash Redis for persistent cross-instance rate limiting:
   - `UPSTASH_REDIS_REST_URL`: Your Upstash Redis REST URL
   - `UPSTASH_REDIS_REST_TOKEN`: Your Upstash Redis REST Token

### 6. Redeploy the Project
After configuring the environment variables in Vercel:
- Trigger a redeployment via Vercel Dashboard or run:
  ```bash
  npx vercel --prod
  ```

### 7. Verification
1. Visit `https://mvdev.in/contact`.
2. Fill out Name, Email, Subject, and Message.
3. Submit the form.
4. Verify the success confirmation banner in the UI.
5. Check your Gmail inbox at `mohanavelandev@gmail.com` for the delivered note with direct `replyTo` enabled.
