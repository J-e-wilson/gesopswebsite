import { useState } from 'react';
import { api } from '../../lib/api';

interface FileUploadFieldProps {
  id: string;
  bucket: 'documents' | 'photos';
  value: string;
  onChange: (url: string) => void;
}

/** Uploads to the PHP API, which saves the file under api/uploads/<bucket>/ and returns its public URL. */
export function FileUploadField({ id, bucket, value, onChange }: FileUploadFieldProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFile(file: File) {
    setUploading(true);
    setError(null);
    try {
      const form = new FormData();
      form.append('bucket', bucket);
      form.append('file', file);
      const result = await api.upload<{ url: string }>('upload.php', form);
      onChange(result.url);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-2">
      {value && (
        <div className="flex items-center justify-between gap-3 rounded-lg border border-gray-200 px-3 py-2 text-sm">
          <a href={value} target="_blank" rel="noopener noreferrer" className="truncate text-brand-700 hover:text-brand-800">
            {value.split('/').pop()}
          </a>
          <button type="button" onClick={() => onChange('')} className="shrink-0 text-xs font-medium text-gray-500 hover:text-red-600">
            Remove
          </button>
        </div>
      )}
      <input
        id={id}
        type="file"
        accept={bucket === 'photos' ? 'image/*' : 'application/pdf'}
        disabled={uploading}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
          e.target.value = '';
        }}
        className="block w-full text-sm text-gray-600 file:mr-3 file:rounded-full file:border-0 file:bg-brand-50 file:px-4 file:py-2 file:text-sm file:font-medium file:text-brand-700 hover:file:bg-brand-100"
      />
      {uploading && <p className="text-xs text-gray-500">Uploading…</p>}
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
