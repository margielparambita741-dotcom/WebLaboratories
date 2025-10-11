document.getElementById('loadDog').addEventListener('click', () => {
  fetch('https://dog.ceo/api/breeds/image/random')
    .then(response => response.json())
    .then(data => {
      const dogContainer = document.getElementById('dogContainer');
      dogContainer.innerHTML = ''; // Clear previous image

      const img = document.createElement('img');
      img.src = data.message;
      img.alt = 'A random dog';
      dogContainer.appendChild(img);
    })
    .catch(error => {
      console.error('Error fetching dog image:', error);
    });
});