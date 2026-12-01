export function getTableFromUrl(): string {
  const table = new URLSearchParams(window.location.search).get('mesa');
  return table && /^[1-9]\d?$/.test(table) ? table : '';
}

export function scrollToElement(id: string): void {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}
