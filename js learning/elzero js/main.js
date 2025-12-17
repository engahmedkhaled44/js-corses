// window.onload = function() {
//     document.querySelector("h1").style.color = "red";
// };

// window.alert("hello");

// document.write("hello");

// console.log("hi");


/* Add custom Js styles below */ 
const overlay = `
  <div class="overlay">
    <div class="popup-container" id="popupContainer">
      <div class="popup-header">
        <button id="closeButton">&times;</button>
      </div>
      <div class="popup-content">
        <img src="https://cdn.salla.sa/form-builder/ODvc9buMDN4htZykkXvlKA8XJIp564xMgurqbgCD.png" alt="image" border="0">
      </div>
    </div>
  </div>
`;

// Insert the overlay HTML into the page
document.body.insertAdjacentHTML("afterbegin", overlay);

// Function to hide the popup and overlay
function hidePopup() {
  const container = document.getElementById('popupContainer');
  const overlay = document.querySelector('.overlay');
  if (container && overlay) {
    container.style.display = "none";
    overlay.style.display = "none";
  }
}

// Add event listener to close button
const closeBtn = document.getElementById('closeButton');
if (closeBtn) {
  closeBtn.addEventListener('click', hidePopup);
}


document.body.prepend(btn);

let shown = false;
btn.addEventListener('click', () => {
    document.querySelector('.overlay').style.display = shown ? 'none' : 'flex';
    document.querySelector('.popup-container').style.display = shown ? 'none' : 'flex';
    shown = !shown;
})


/* pop up show after duration */
setTimeout(() => {
  document.querySelector('.overlay').style.display = 'flex';
  document.querySelector('.popup-container').style.display = 'flex';
  
  shown = true;
  document.querySelector('button.toggler').style.display = 'block !important';
}, 20000);