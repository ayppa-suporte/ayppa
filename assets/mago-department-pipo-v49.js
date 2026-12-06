const DEPARTMENT = "Pipo";

export function createPipoImplementation() {
  let disposed = false;
  return Object.freeze({
    department: DEPARTMENT,
    get disposed() { return disposed; },
    dispose() { disposed = true; },
  });
}

export default createPipoImplementation;
