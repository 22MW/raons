import { randomBytes } from 'node:crypto';
import { ProjectDataError } from '../contratos/registros-proyecto.mjs';
import { artifactAreas } from '../contratos/catalogo-artefactos.mjs';
import { dataParts, parseJson, readManaged, resolveWorkspace } from './almacen-proyecto.mjs';

export const SENSITIVE_AREA = 'negocio';
export const privacyTtlMs = 5 * 60 * 1000;
const tokenPattern = /^[A-Za-z0-9_-]{43}$/;

export function isSensitiveArea(area) {
  return area === SENSITIVE_AREA || area?.sensitive === true ||
    area?.id === SENSITIVE_AREA || area?.area === SENSITIVE_AREA;
}

export function isSensitivePath(relative) {
  return typeof relative === 'string' && (relative === SENSITIVE_AREA || relative.startsWith(`${SENSITIVE_AREA}/`));
}

export function sensitiveDenied() {
  return new ProjectDataError('project_denied',
    'El área de negocio es sensible: desde el panel solo se lee con consentimiento local y nunca se escribe. No se ha leído ni modificado.');
}

export function protectedAreasMetadata(locked = true) {
  return artifactAreas.filter(isSensitiveArea).map(({ id }) => ({
    id, requiresConsent: true, readOnly: true, locked: Boolean(locked)
  }));
}

export function redactCommercial(record) {
  const copy = structuredClone(record);
  if (copy?.data && Object.hasOwn(copy.data, 'comercial')) delete copy.data.comercial;
  return copy;
}

export function publicContext(context) {
  return redactCommercial(context);
}

export function publicSnapshot(snapshot) {
  return { ...snapshot, context: publicContext(snapshot.context) };
}

export function publicResume(resume) {
  const copy = structuredClone(resume);
  delete copy.comercial;
  return copy;
}

// Public adapters never accept commercial content from a caller. Existing
// inherited commercial notes are preserved byte-for-byte in the canonical
// record while the CAS hash still refers to that real source.
export function applyPublicCommercialPolicy(incoming, existing) {
  const copy = structuredClone(incoming);
  if (!copy || typeof copy !== 'object' || Array.isArray(copy)) return copy;
  if (copy.data && typeof copy.data === 'object' && !Array.isArray(copy.data)) delete copy.data.comercial;
  if (existing?.data && Object.hasOwn(existing.data, 'comercial')) {
    if (!copy.data || typeof copy.data !== 'object' || Array.isArray(copy.data)) copy.data = {};
    copy.data.comercial = structuredClone(existing.data.comercial);
  }
  return copy;
}

export async function readContextForPublicWrite(workspace) {
  const root = await resolveWorkspace(workspace);
  const raw = await readManaged(root, [...dataParts, 'context.json'], { optional: true });
  return raw ? parseJson(raw.bytes) : null;
}

export function crearAlmacenPrivacidad({ ttlMs = privacyTtlMs, maxTokens = 64, now = Date.now } = {}) {
  if (!Number.isSafeInteger(ttlMs) || ttlMs < 1 || !Number.isSafeInteger(maxTokens) || maxTokens < 1) {
    throw new ProjectDataError('validation_error', 'Configuración de privacidad no válida.');
  }
  const tokens = new Map();
  const prune = () => {
    const instant = now();
    for (const [token, expiresAt] of tokens) if (expiresAt <= instant) tokens.delete(token);
  };
  return {
    issue() {
      prune();
      while (tokens.size >= maxTokens) tokens.delete(tokens.keys().next().value);
      const token = randomBytes(32).toString('base64url');
      const expiresAt = now() + ttlMs;
      tokens.set(token, expiresAt);
      return { token, expiresAt: new Date(expiresAt).toISOString(), ttlSeconds: Math.ceil(ttlMs / 1000),
        scope: [SENSITIVE_AREA, 'comercial', 'encargos'] };
    },
    check(token) {
      if (typeof token !== 'string' || !tokenPattern.test(token)) return false;
      const expiresAt = tokens.get(token);
      if (expiresAt === undefined) return false;
      if (expiresAt <= now()) { tokens.delete(token); return false; }
      return true;
    },
    revoke(token) {
      if (typeof token !== 'string' || !tokenPattern.test(token) || !tokens.has(token)) return false;
      tokens.delete(token);
      return true;
    }
  };
}
