# Chroma Prompt Playground

built only front end of this master prompt using the colour theme of this image

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/358568ae-f29f-4835-bc05-558f84198f7d).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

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

Google Gemini is selected by default. OpenAI and Anthropic are optional providers; to enable them, add `OPENAI_API_KEY` and/or `ANTHROPIC_API_KEY` to `.env.local`. Users can choose a configured provider from the AI Workspace prompt controls.
