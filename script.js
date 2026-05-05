 let btn = document.getElementById("btn");
    let num = document.getElementById("num");
    let diceImage = document.getElementById("dice-image");

    btn.addEventListener("click", function() {
      let randomnum = Math.ceil(Math.random() * 6);
      num.innerText = randomnum;
      if(randomnum === 1) {
        diceImage.src = "images/one.png";
      } else if(randomnum === 2) {
        diceImage.src = "images/two.png";
      } else if(randomnum === 3) {
        diceImage.src = "images/three.png";
      } else if(randomnum === 4) {
        diceImage.src = "images/four.png";
      } else if(randomnum === 5) {
        diceImage.src = "images/five.png";
      } else {
        diceImage.src = "images/six.png";
      }
    });