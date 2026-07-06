import { useState, useCallback, useEffect, useRef } from 'react';
import type { FormTemplate } from './types';
import { presetTemplates } from './defaultConfig';

const API = '/api/templates';

async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  });
  return res.json() as Promise<T>;
}

export function useTemplateStore() {
  const [templates, setTemplates] = useState<FormTemplate[]>([]);
  const [loaded, setLoaded] = useState(false);
  const savingRef = useRef(false);

  useEffect(() => {
    fetchJson<FormTemplate[]>(API).then((data) => {
      if (data.length === 0) {
        const seeded = presetTemplates.map((p) => ({
          ...JSON.parse(JSON.stringify(p)),
          createdAt: Date.now(),
          updatedAt: Date.now(),
        }));
        fetchJson<FormTemplate[]>(API, {
          method: 'POST',
          body: JSON.stringify(seeded),
        }).then((saved) => {
          setTemplates(saved);
          setLoaded(true);
        });
      } else {
        setTemplates(data);
        setLoaded(true);
      }
    });
  }, []);

  const syncToServer = useCallback((next: FormTemplate[]) => {
    if (savingRef.current) return;
    savingRef.current = true;
    fetchJson(API, { method: 'PUT', body: JSON.stringify(next) }).finally(() => {
      savingRef.current = false;
    });
  }, []);

  const addTemplate = useCallback((tpl: FormTemplate) => {
    setTemplates((prev) => {
      const next = [...prev, tpl];
      syncToServer(next);
      return next;
    });
  }, [syncToServer]);

  const updateTemplate = useCallback((id: string, patch: Partial<FormTemplate>) => {
    setTemplates((prev) => {
      const next = prev.map((t) =>
        t.id === id ? { ...t, ...patch, updatedAt: Date.now() } : t,
      );
      syncToServer(next);
      return next;
    });
  }, [syncToServer]);

  const deleteTemplate = useCallback((id: string) => {
    setTemplates((prev) => {
      const next = prev.filter((t) => t.id !== id);
      syncToServer(next);
      return next;
    });
  }, [syncToServer]);

  const duplicateTemplate = useCallback((id: string) => {
    setTemplates((prev) => {
      const src = prev.find((t) => t.id === id);
      if (!src) return prev;
      const clone: FormTemplate = {
        ...JSON.parse(JSON.stringify(src)),
        id: `tpl_${Date.now()}`,
        name: `${src.name} (副本)`,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      const next = [...prev, clone];
      syncToServer(next);
      return next;
    });
  }, [syncToServer]);

  const resetTemplate = useCallback((id: string) => {
    setTemplates((prev) => {
      const current = prev.find((t) => t.id === id);
      const preset = presetTemplates.find((p) => p.id === id) ||
        (current && presetTemplates.find((p) => p.name === current.name));
      if (!preset) return prev;
      const next = prev.map((t) =>
        t.id === id
          ? { ...JSON.parse(JSON.stringify(preset)), id, createdAt: Date.now(), updatedAt: Date.now() }
          : t,
      );
      syncToServer(next);
      return next;
    });
  }, [syncToServer]);

  return { templates, loaded, addTemplate, updateTemplate, deleteTemplate, duplicateTemplate, resetTemplate };
}
