export async function uploadVerifiedFile(bucket: string, path: string, file: File | Blob, _options?: unknown) {
  try {
    const body = new FormData(); body.set('bucket', bucket); body.set('path', path); body.set('file', file);
    const response = await fetch('/api/uploads', { method: 'POST', body }); const result = await response.json();
    if (!response.ok) return { data: null, error: new Error(result.error || 'Încărcarea nu a reușit.') };
    return { data: result.data as { path: string }, error: null };
  } catch { return { data: null, error: new Error('Conexiunea a eșuat. Încearcă din nou.') }; }
}
