function getScrollbarWidth() {
  const scrollDiv = document.createElement('div')
  scrollDiv.style.width = '100px'
  scrollDiv.style.height = '100px'
  scrollDiv.style.overflow = 'scroll'
  scrollDiv.style.position = 'absolute'
  scrollDiv.style.top = '-9999px'

  document.body.appendChild(scrollDiv)

  const scrollbarWidth = scrollDiv.offsetWidth - scrollDiv.clientWidth

  document.body.removeChild(scrollDiv)

  return scrollbarWidth
}

export function setWidthProperties() {
  const scrollbarWidth = getScrollbarWidth()
  document.documentElement.style.setProperty('--scrollbar-width', `${scrollbarWidth}px`)
  document.documentElement.style.setProperty('--width-without-scrollbar', `${window.innerWidth - scrollbarWidth}px`)
}
