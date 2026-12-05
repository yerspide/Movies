export async function safeExecute<T>(callback: () => Promise<T>) {
  try {
    return await callback()
  } catch(e) {
    console.error(e)
  }
}
