function loadMenu() {
  const content = document.getElementById('content');

  const heading = document.createElement('h1');
  heading.textContent = 'Our Pokemon Menu';

  const item1 = document.createElement('p');
  item1.textContent = 'Pikachu Pizza - A cheesy delight with a spark of flavor!';

  const item2 = document.createElement('p');
  item2.textContent = 'Charmander Chili - A fiery dish that will warm your heart!';

  const item3 = document.createElement('p');
  item3.textContent = 'Bulbasaur Burger - A fresh and green treat for your taste buds!';

  content.appendChild(heading);
  content.appendChild(item1);
  content.appendChild(item2);
  content.appendChild(item3);

}

export default loadMenu;