function acceptLove(){

  document.querySelector('.proposal-section').classList.add('d-none');

  const finalSection = document.getElementById('finalSection');

  finalSection.classList.remove('d-none');

  createHearts();

}

/* BOTÓN NO ESCAPA */

const noBtn = document.getElementById('noBtn');

noBtn.addEventListener('mouseover', () => {

  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;

  noBtn.style.transform = `translate(${x}px, ${y}px)`;

});

/* CORAZONES */

function createHearts(){

  setInterval(() => {

    const heart = document.createElement('div');

    heart.innerHTML = '💖';

    heart.style.position = 'fixed';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.bottom = '-20px';
    heart.style.fontSize = '30px';
    heart.style.zIndex = '9999';

    heart.style.animation = 'floatUp 4s linear forwards';

    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 4000);

  }, 300);

}