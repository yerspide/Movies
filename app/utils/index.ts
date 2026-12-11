export function cloneObject<T>(obj: T): T {
  return JSON.parse(JSON.stringify((obj)))
}

export function isObjectEqual(obj1: object, obj2: object) {
  return JSON.stringify(obj1) === JSON.stringify(obj2)
}

