import { NextRequest, NextResponse } from 'next/server';
import { SYSTEM_PROMPT, DEMO_SOP, SOP_TYPES } from '@/lib/constants';
import { extractTitle } from '@/lib/utils';
import type { GenerateSOPRequest, GenerateSOPResponse } from '@/types';

const SOP_TYPE_CONTEXT: Record<string, string> = {
  general: 'This is a general business process.',
  software: 'This is a software walkthrough or application tutorial.',
  onboarding: 'This is a client onboarding procedure.',
  technical: 'This is a technical setup or configuration guide.',
  meeting: 'This is a meeting protocol or agenda template.',
};

export async function POST(request: NextRequest) {
  try {
    const body: GenerateSOPRequest = await request.json();
    const { transcript, sopType, companyName } = body;

    if (!transcript || !transcript.trim()) {
      return NextResponse.json(
        { error: 'Transcript is required' },
        { status: 400 }
      );
    }

    const apiKey = request.headers.get('X-API-Key');
    const apiProvider = request.headers.get('X-API-Provider') || 'openai';

    // If no API key, return demo response
    if (!apiKey) {
      return NextResponse.json<GenerateSOPResponse>({
        sop: DEMO_SOP,
        title: extractTitle(DEMO_SOP),
        generatedAt: new Date().toISOString(),
      });
    }

    // Prepare the system prompt with company name
    const finalSystemPrompt = SYSTEM_PROMPT.replace(
      '{{COMPANY_NAME}}',
      companyName || 'AI Biz Automate'
    );

    // Get SOP type context
    const typeContext = SOP_TYPE_CONTEXT[sopType] || SOP_TYPE_CONTEXT.general;
    const sopTypeLabel = SOP_TYPES.find(t => t.value === sopType)?.label || 'General Process';

    // User prompt with context
    const userPrompt = `Please transform the following transcript into a professional SOP.

SOP Type: ${sopTypeLabel}
Context: ${typeContext}

Transcript:
${transcript}

Remember to:
1. Clean up all filler words and false starts
2. Structure the output using the exact format specified
3. Use imperative verbs and be specific
4. Add warnings for any destructive or irreversible actions
5. Include a troubleshooting table if relevant`;

    let sop: string;

    // Call the appropriate API based on provider
    if (apiProvider === 'openai') {
      sop = await callOpenAI(apiKey, finalSystemPrompt, userPrompt);
    } else if (apiProvider === 'anthropic') {
      sop = await callAnthropic(apiKey, finalSystemPrompt, userPrompt);
    } else if (apiProvider === 'google') {
      sop = await callGoogle(apiKey, finalSystemPrompt, userPrompt);
    } else {
      return NextResponse.json(
        { error: 'Invalid API provider' },
        { status: 400 }
      );
    }

    return NextResponse.json<GenerateSOPResponse>({
      sop,
      title: extractTitle(sop),
      generatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error generating SOP:', error);
    const message = error instanceof Error ? error.message : 'Failed to generate SOP';
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}

async function callOpenAI(apiKey: string, systemPrompt: string, userPrompt: string): Promise<string> {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 4000,
    }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error?.message || `OpenAI API error: ${response.status}`);
  }

  const data = await response.json();
  return data.choices[0]?.message?.content || '';
}

async function callAnthropic(apiKey: string, systemPrompt: string, userPrompt: string): Promise<string> {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4000,
      system: systemPrompt,
      messages: [
        { role: 'user', content: userPrompt },
      ],
    }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error?.message || `Anthropic API error: ${response.status}`);
  }

  const data = await response.json();
  return data.content[0]?.text || '';
}

async function callGoogle(apiKey: string, systemPrompt: string, userPrompt: string): Promise<string> {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: `${systemPrompt}\n\n${userPrompt}` },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 4000,
        },
      }),
    }
  );

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error?.message || `Google API error: ${response.status}`);
  }

  const data = await response.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text || '';
}
