document.addEventListener('DOMContentLoaded', () => {
document.querySelectorAll('.togglemobtext_button').forEach(button => {
  button.addEventListener('click', function () {
    const parent = button.closest('.staff_person_desktop');
    const hoverInfo = parent.querySelector('.holds_hover_info');

    if (hoverInfo) {
      hoverInfo.classList.toggle('showtext');
      button.classList.toggle('toggleized');
    }
  });
});

  
});