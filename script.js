
document.addEventListener("DOMContentLoaded", (event) => {
  var boxColor = document.getElementById("color-box");
  var changeColor = document.getElementById("change-color-btn")

  var hexadecimal = "0123456789ABCDF"
  function getRandomColor(){
    let color = "#";
    let value;
    for(let i=0; i<6; i++){
        value = Math.floor(Math.random() * hexadecimal.length);
            console.log(value);

        color+= hexadecimal[value]
    }
    console.log(color);
    return color;
  }


  changeColor.onclick = function () {
    boxColor.style.backgroundColor = getRandomColor()
  }
});

// This synchronous script is going to delay parsing of the DOM,
// so the DOMContentLoaded event is going to launch later.
