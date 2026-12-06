const DEPARTMENT = "Maky";

export function createMakyImplementation() {
  let disposed = false;
  return Object.freeze({
    department: DEPARTMENT,
    get disposed() { return disposed; },
    dispose() { disposed = true; },
  });
}

export default createMakyImplementation;
