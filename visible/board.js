//import { create_new_canvas } from "./board_manipulation/canvas";

const board = document.querySelector("#board");

const button_add_canvas = document.querySelector("#button_add_canvas");

let canvas_list = [];
let context_list = [];
const canvas = document.querySelector("canvas");
const context = canvas.getContext("2d");

// button_add_canvas.addEventListener("click", () =>{
//     canvas_list.push(create_new_canvas(window.innerWidth*0.4, window.innerWidth*0.64));
//     context_list.push(canvas_list[(canvas_list.length) -1].getContext("2d"));
// });


document.addEventListener("mouse_down", onmousedown, false);
document.addEventListener("mouse_move", onmousemove, false);



    // let context = context_list[context_list.length-1]
canvas.addEventListener("mousemove", (e) => {
    context.beginPath();
    context.arc(e.offsetX, e.offsetY, 7.5, 0, Math.PI * 2);
    context.lineWidth = 5;
    context.strokeStyle = "black";
    context.stroke();
    console.log("move", e.offsetX, e.offsetY)
});


function create_new_canvas(width, height){
    let newCanvasSegment = document.createElement("div");
    newCanvasSegment.classList.add("canvas_segment");
    board.appendChild(newCanvasSegment);

    let newCanvas = document.createElement("canvas");
    newCanvas.classList.add("canvas");
    newCanvas.width = width;
    newCanvas.height = height;
    newCanvasSegment.appendChild(newCanvas);

    let newDeleteButton = document.createElement("button");
    newDeleteButton.innerHTML = "remove";
    newCanvasSegment.appendChild(newDeleteButton);
    
    newDeleteButton.addEventListener("click", ()=>{
        newCanvasSegment.remove();
    })

    //testing purposes
    //let newCardText = document.createTextNode("temp new card text");
    //newCanvasSegment.appendChild(newCardText);
}