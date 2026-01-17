export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '...';
}

export function extractTitle(sopContent: string): string {
  // Try to extract title from markdown H1
  const h1Match = sopContent.match(/^#\s+(.+)$/m);
  if (h1Match) {
    return h1Match[1].trim();
  }

  // Fallback: use first line or first 50 chars
  const firstLine = sopContent.split('\n')[0];
  return truncateText(firstLine.replace(/^#+\s*/, ''), 50) || 'Untitled SOP';
}

export function downloadMarkdown(content: string, filename: string): void {
  const blob = new Blob([content], { type: 'text/markdown' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename.replace(/[^a-z0-9]/gi, '-').toLowerCase()}.md`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for older browsers
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      document.body.removeChild(textarea);
      return true;
    } catch {
      document.body.removeChild(textarea);
      return false;
    }
  }
}

export function getCharacterCount(text: string): string {
  const count = text.length;
  if (count === 0) return '0 characters';
  if (count === 1) return '1 character';
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}k characters`;
  }
  return `${count} characters`;
}

export function getSopTypeLabel(value: string, types: readonly { value: string; label: string }[]): string {
  const type = types.find(t => t.value === value);
  return type?.label || value;
}

export const STORAGE_KEYS = {
  SAVED_SOPS: 'sop-alchemist-saved-sops',
  SETTINGS: 'sop-alchemist-settings',
} as const;
