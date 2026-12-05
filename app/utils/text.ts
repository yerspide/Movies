export function getFirstLetterUppercase(str: string) {
  if (str.length) {
    return str[0]?.toUpperCase() + str.slice(1)
  }

  return str
}

export function unite(list: string[]) {
  return list.filter(Boolean).join(' ')
}
