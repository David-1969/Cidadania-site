// Função para rolagem suave até a seção correspondente
function scrollToSection(id) {
  const section = document.getElementById(id);
  if (section) {
    window.scrollTo({
      top: section.offsetTop - 100,
      behavior: 'smooth'
    });
  }
}
