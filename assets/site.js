const gallery = document.querySelector('[data-gallery]');
const tabList = gallery.querySelector('[role="tablist"]');
const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));
const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));

function selectScreenshot(selectedIndex, moveFocus) {
  tabs.forEach((tab, index) => {
    const isSelected = index === selectedIndex;
    tab.setAttribute('aria-selected', String(isSelected));
    tab.tabIndex = isSelected ? 0 : -1;
    panels[index].hidden = !isSelected;
  });

  if (moveFocus) tabs[selectedIndex].focus();
}

tabs.forEach((tab, index) => {
  const panel = panels[index];
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', tab.id);
  tab.addEventListener('click', () => selectScreenshot(index, false));
});

tabList.addEventListener('keydown', (event) => {
  const activeIndex = tabs.indexOf(event.target);
  if (activeIndex === -1) return;

  let selectedIndex;
  switch (event.key) {
    case 'ArrowLeft':
      selectedIndex = (activeIndex + tabs.length - 1) % tabs.length;
      break;
    case 'ArrowRight':
      selectedIndex = (activeIndex + 1) % tabs.length;
      break;
    case 'Home':
      selectedIndex = 0;
      break;
    case 'End':
      selectedIndex = tabs.length - 1;
      break;
    default:
      return;
  }

  event.preventDefault();
  selectScreenshot(selectedIndex, true);
});

selectScreenshot(0, false);
tabList.hidden = false;
