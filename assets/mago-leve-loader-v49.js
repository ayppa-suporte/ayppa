(() => {
  "use strict";

  const VERSION = "mago-leve-loader-v49";
  const DEPARTMENTS = Object.freeze(["Waz", "Maky", "Fin", "Opy", "Jún", "Pipo"]);
  const FIXED_IMPORTS = Object.freeze({
    Waz: () => import("/assets/mago-department-waz-v49.js"),
    Maky: () => import("/assets/mago-department-maky-v49.js"),
    Fin: () => import("/assets/mago-department-fin-v49.js"),
    Opy: () => import("/assets/mago-department-opy-v49.js"),
    Jún: () => import("/assets/mago-department-jun-v49.js"),
    Pipo: () => import("/assets/mago-department-pipo-v49.js"),
  });
  const state = { phase: "shell", department: null };
  const listeners = new Set();
  let generation = 0;
  let active = null;

  function publish(next) {
    state.phase = next.phase;
    state.department = next.department || null;
    for (const listener of listeners) {
      try { listener({ phase: state.phase, department: state.department }); } catch {}
    }
  }

  async function disposeQuietly(implementation) {
    try { await implementation?.dispose?.(); } catch {}
  }

  async function closeActive() {
    const previous = active;
    active = null;
    if (previous) await disposeQuietly(previous.implementation);
  }

  async function select(requestedDepartment) {
    const token = ++generation;
    await closeActive();
    if (!DEPARTMENTS.includes(requestedDepartment)) {
      if (token === generation) publish({ phase: "failed" });
      return { outcome: "invalid_department", state: { ...state } };
    }

    const department = requestedDepartment;
    publish({ phase: "loading", department });
    let implementation;
    try {
      const module = await FIXED_IMPORTS[department]();
      const factory = module?.default;
      implementation = typeof factory === "function" ? await factory() : null;
      if (!implementation || typeof implementation.dispose !== "function") throw new Error("invalid_implementation");
    } catch {
      if (token === generation) publish({ phase: "failed", department });
      return { outcome: "failed", state: { ...state } };
    }

    if (token !== generation) {
      await disposeQuietly(implementation);
      return { outcome: "superseded", state: { ...state } };
    }
    active = { department, implementation };
    publish({ phase: "active", department });
    return { outcome: "loaded", state: { ...state } };
  }

  async function returnToShell() {
    ++generation;
    await closeActive();
    publish({ phase: "shell" });
    return { ...state };
  }

  const api = {
    version: VERSION,
    departments: DEPARTMENTS.slice(),
    select,
    returnToShell,
    getState: () => ({ ...state }),
    getActiveDepartment: () => active?.department || null,
    subscribe(listener) {
      if (typeof listener !== "function") throw new TypeError("mago_leve_listener_invalid");
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };

  globalThis.AYPPA_MAGO_LEVE_V49 = Object.freeze(api);
})();
