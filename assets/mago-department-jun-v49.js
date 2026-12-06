const DEPARTMENT = "Jún";

export function createJunImplementation() {
  let disposed = false;
  return Object.freeze({
    department: DEPARTMENT,
    get disposed() { return disposed; },
    dispose() { disposed = true; },
  });
}

export default createJunImplementation;
