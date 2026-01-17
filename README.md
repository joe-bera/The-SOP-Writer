# SOP Alchemist

Transform messy transcripts, voice notes, and brain dumps into professional Standard Operating Procedures.

## Features

- **Transcript Input**: Paste your raw transcripts, voice note texts, or brain dumps
- **AI-Powered Processing**: Leverages OpenAI, Anthropic, or Google Gemini to generate clean SOPs
- **Multiple SOP Types**: General Process, Software Walkthrough, Client Onboarding, Technical Setup, Meeting Protocol
- **Markdown Output**: Professional formatting with headers, lists, tables, and checkboxes
- **Interactive Checkboxes**: Test your SOPs with interactive checkbox toggles
- **Copy & Download**: Export SOPs as markdown files or copy to clipboard
- **Saved SOPs**: LocalStorage persistence for your generated SOPs
- **Settings**: Configure API provider, API key, company name, and default SOP type

## Tech Stack

- Next.js 14+ (App Router)
- TypeScript (strict mode)
- Tailwind CSS
- Lucide React (icons)
- React-Markdown with remark-gfm
- Zustand for state management
- LocalStorage for persistence

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) with your browser.

## Configuration

Click the Settings gear icon in the sidebar to configure:

- **API Provider**: Choose between OpenAI, Anthropic, or Google Gemini
- **API Key**: Your API key (stored locally, never sent to external servers)
- **Company Name**: Appears in the footer of generated SOPs
- **Default SOP Type**: Your preferred SOP type

## Demo Mode

If no API key is configured, the app runs in demo mode and returns a sample SOP.

## Project Structure

```
/app
  /api
    /generate-sop
      route.ts          # API endpoint for SOP generation
  /components
    InputPanel.tsx      # Raw transcript textarea
    OutputPanel.tsx     # Rendered SOP with markdown
    Sidebar.tsx         # Navigation and controls
    SettingsModal.tsx   # Settings configuration
    SavedSOPList.tsx    # List of saved SOPs
    SOPTypeSelector.tsx # SOP type dropdown
  page.tsx              # Main page layout
  layout.tsx            # Root layout
  globals.css           # Tailwind and custom styles
/lib
  store.ts              # Zustand store
  utils.ts              # Helper functions
  constants.ts          # SOP types, prompts, defaults
/types
  index.ts              # TypeScript interfaces
```

## License

MIT
