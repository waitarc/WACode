/** На телефоне прокручивается страница, в компактном окне — сам экран приложения. */
export function scrollToTop() {
  window.scrollTo(0, 0)
  document.querySelector('.screen')?.scrollTo(0, 0)
}
