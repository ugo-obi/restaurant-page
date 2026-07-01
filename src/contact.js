function loadContact() {
  const content = document.getElementById('content');

  const heading = document.createElement('h1');
  heading.textContent = 'Contact Us';

  const address = document.createElement('p');
  address.textContent = '123 Pokemon Street, Pallet Town, Kanto Region';

  const phone = document.createElement('p');
  phone.textContent = 'Phone: (123) 456-7890';

  const hours = document.createElement('p');
  hours.textContent = 'Hours: Mon-Fri 11am - 9pm, Sat-Sun 10am - 10pm';

  content.appendChild(heading);
  content.appendChild(address);
  content.appendChild(phone);
  content.appendChild(hours);
}

export default loadContact;