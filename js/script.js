const nameBox = document.querySelector('.name');

const colorClasses = [
  'name--white',
  'name--red',
  'name--blue',
  'name--green',
  'name--yellow'
];

let currentIndex = 0;

function cycleColor() {
 
  nameBox.classList.remove(colorClasses[currentIndex]);


  currentIndex = (currentIndex + 1) % colorClasses.length;


  nameBox.classList.add(colorClasses[currentIndex]);
}


nameBox.addEventListener('click', cycleColor);


nameBox.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    cycleColor();
  }
});