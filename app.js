let resetbtn = document.querySelector(".resetbtn")
let boxes = document.querySelectorAll(".cell")
let turn0 = true;
let click = 0;
const winarray = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 4, 6],
    [2, 5, 8],
    [3, 4, 5],
    [6, 7, 8]
]
// boxes.addEventListener("click",()=>{
//     console.log("box is clicked");
// }) here the boxes is a list of nodes hence we need to loop on leach of it.
function playclickSound() {
    const audio = new Audio('click-345983.mp3'); 
    audio.play();
  }
  function playwinSound() {
    const audio = new Audio('11l-victory-1749704552668-358772.mp3'); 
    audio.play();
  }
  function playdrawSound() {
    const audio = new Audio('level-up-05-326133.mp3');
    audio.play();
  }
    function playrestartSound() {
    const audio = new Audio('game-start-6104.mp3');
    audio.play();
  }
boxes.forEach((box) => {
    box.addEventListener("click", () => {
       
        playclickSound();
        if (turn0) {
            box.innerHTML = "O";
            turn0 = false;
        }
        else {
            box.innerHTML = "X";
            turn0 = true;
        }
        click += 1;
        box.disabled = true;

        for (pat of winarray) {
            let val1 = boxes[pat[0]].innerHTML;
            let val2 = boxes[pat[1]].innerHTML;
            let val3 = boxes[pat[2]].innerHTML;
            if (val1 != "" && val2 != "" && val3 != "" && val1 == val2 && val2 == val3) {
                console.log(`winner is ${val1}`);
                document.getElementById("msg").innerText = `Winner is Player ${val1}`;
                document.getElementsByClassName("output")[0].classList.remove("hide");
                disablebox();
                playwinSound();
            }
            else if(click==9){
                document.getElementById("msg").innerText = `It's a Draw!!`;
                document.getElementsByClassName("output")[0].classList.remove("hide");
                disablebox();
                playdrawSound();
            }
        }
    });
});
function disablebox() {

    boxes.forEach((box) => {
        box.disabled = true;
    })

}
function reset(){
    boxes.forEach((box) => {
        box.disabled = false;
        box.innerHTML="";
        document.getElementsByClassName("output")[0].classList.add("hide");
        turn0 = true;
        click = 0;
        playrestartSound();
    })

}