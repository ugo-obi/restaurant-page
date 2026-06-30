function loadHome() {
  const content = document.getElementById("content");
  const heading = document.createElement("h1");
  heading.textContent = "Welcome to Pokemon Trainers Restaurant";

  const image = document.createElement("img");
  image.src = "https://placehold.co/600/400";
  image.alt = "Pokemon Trainers Restaurant";

  const paragraph = document.createElement("p");
  paragraph.textContent = `Step into a world where every meal is an adventure! At Pokemon Trainers 
       Restaurant, young trainers can refuel between battles  on delicious,
       Pokemon-themed dishes made just for kids. Catch them all - one bite at a time`;

  content.appendChild(heading);
  content.appendChild(image);
  content.appendChild(paragraph);
}

export default loadHome;