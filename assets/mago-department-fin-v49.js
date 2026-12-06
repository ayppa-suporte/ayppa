const DEPARTMENT = "Fin";

export function createFinImplementation() {
  let disposed = false;
  return Object.freeze({
    department: DEPARTMENT,
    get disposed() { return disposed; },
    dispose() { disposed = true; },
  });
}

export default createFinImplementation;
