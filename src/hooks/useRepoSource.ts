import { useEffect, useState } from 'react';
import type { SourceApiResponse, TrackedFile } from '@/catalog/types';
import { resolveAssetUrl } from '@/lib/urls';

type SourceState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; data: SourceApiResponse };

const textEncoder = new TextEncoder();

export function useRepoSource(
  repoId: string | undefined,
  file: TrackedFile | undefined,
  enabled: boolean,
): SourceState {
  const [state, setState] = useState<SourceState>({ status: 'idle' });

  const filePath = file?.path;
  const fileKind = file?.kind;
  const fileServeUrl = file?.serveUrl;
  const fileSizeBytes = file?.sizeBytes ?? 0;

  useEffect(() => {
    if (!enabled || !repoId || !filePath || !fileServeUrl) {
      setState({ status: 'idle' });
      return;
    }

    if (fileKind === 'image') {
      setState({
        status: 'ready',
        data: {
          kind: 'image',
          repoId,
          file: filePath,
          sizeBytes: fileSizeBytes,
          imageUrl: resolveAssetUrl(fileServeUrl),
        },
      });
      return;
    }

    const controller = new AbortController();
    setState({ status: 'loading' });

    fetch(resolveAssetUrl(fileServeUrl), { signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        return res.text();
      })
      .then((content) => {
        const lineCount = content.length === 0 ? 0 : content.split(/\r?\n/).length;
        const sizeBytes = textEncoder.encode(content).byteLength;
        setState({
          status: 'ready',
          data: {
            kind: 'text',
            repoId,
            file: filePath,
            sizeBytes,
            lineCount,
            content,
          },
        });
      })
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === 'AbortError') return;
        setState({
          status: 'error',
          message: err instanceof Error ? err.message : 'Unknown error',
        });
      });

    return () => controller.abort();
  }, [repoId, filePath, fileKind, fileServeUrl, fileSizeBytes, enabled]);

  return state;
}
