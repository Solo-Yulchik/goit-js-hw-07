const listEl = document.querySelector('#categories');
const children = listEl.children.length;
console.log(`Number of categories: ${children}`);

const itemEl = document.querySelectorAll('.item h2');

itemEl.forEach(item => {
  console.log(`Category: ${item.textContent}`);

  console.log(`Elements: ${item.nextElementSibling.children.length}`);
});
