const DEPARTMENT = "Opy";

export function createOpyImplementation() {
  let disposed = false;
  return Object.freeze({
    department: DEPARTMENT,
    get disposed() { return disposed; },
    dispose() { disposed = true; },
  });
}

export default createOpyImplementation;
