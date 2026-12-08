# NEXORA AI

NEXORA AI is an AI workspace for chatting, creating specialized agents, and automating work. The frontend is built with React, TypeScript, TanStack Start, and Tailwind CSS.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

### Google Gemini

The app sends prompts to Google Gemini from the server; provider credentials are never sent to the browser. Add your Google AI API key to the ignored `.env.local` file:

```env
GOOGLE_GENERATIVE_AI_API_KEY=your-google-ai-api-key
```

Restart the dev server after changing the key. The local `dev` and `preview` commands load this file automatically. For a deployed app, configure the same variable as a server-side secret.

Google Gemini (`gemini-3.5-flash-lite`) is selected by default. OpenAI and Anthropic are optional providers; to enable them, add `OPENAI_API_KEY` and/or `ANTHROPIC_API_KEY` to `.env.local`. Users can choose a configured provider from the AI Workspace prompt controls.

### Supabase and Vercel environment variables

For local development, copy `.env.example` to `.env` and replace the placeholders with the Project URL and anon/public key from your Supabase project. Keep real values in the ignored `.env` or `.env.local` files; never commit those files.

For the deployed Vercel app, add these variables in the Vercel project’s **Settings → Environment Variables**:

- `VITE_SUPABASE_URL` — the Supabase Project URL.
- `VITE_SUPABASE_ANON_KEY` — the Supabase anon/public key. Do not use the `service_role` key in a browser app.
- `GOOGLE_GENERATIVE_AI_API_KEY` — the Google AI Studio key used by server-side Gemini requests. Keep this server-only; do not prefix it with `VITE_`.

Set them for Production (and Preview if you use preview deployments), then redeploy so Vite rebuilds the app with the Supabase values and the server receives the Gemini key. The local `.env` and `.env.local` files are not uploaded to Vercel. Configure Supabase Auth’s site URL and redirect allow list for the deployed domain. If database tables or quota functions are missing after configuration, apply the existing `supabase/migrations/001_nexora_schema.sql` migration to that Supabase project.
