import { resolveWorkspace, rootIdentity } from './almacen-proyecto.mjs';
export { resolveWorkspace } from './almacen-proyecto.mjs';

export async function crearPermiso(allowedWorkspaces = []) {
  const roots = new Map();
  async function agregar(workspace) {
    const root = await resolveWorkspace(workspace);
    const identity = await rootIdentity(root);
    const previous = roots.get(identity);
    if (previous) {
      try { if (await rootIdentity(await resolveWorkspace(previous)) === identity) return previous; }
      catch { /* Only explicit registration may replace a stale path. */ }
    }
    roots.set(identity, root);
    return roots.get(identity);
  }
  for (const workspace of allowedWorkspaces) await agregar(workspace);
  return {
    get permitidas() { return [...roots.values()]; },
    agregar,
    permitir: async (workspace) => {
      try {
        const root = await resolveWorkspace(workspace);
        const identity = await rootIdentity(root);
        const registered = roots.get(identity);
        if (!registered) return null;
        const current = await resolveWorkspace(registered);
        return await rootIdentity(current) === identity ? current : null;
      } catch { return null; }
    }
  };
}
