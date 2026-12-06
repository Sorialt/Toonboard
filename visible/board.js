//import { create_new_canvas } from "./board_manipulation/canvas";

const board = document.querySelector("#board");

const button_add_canvas = document.querySelector("#button_add_canvas");

let canvas_list = [];
let context_list = [];

button_add_canvas.addEventListener("click", () =>{
    canvas_list.push(create_new_canvas(window.innerWidth*0.4, window.innerWidth*0.64));
    context_list.push(canvas_list[(canvas_list.length) -1].getContext("2d"));
});


// canvas_list[canvas_list.length-1].addEventListener("mousemove", (e) => {
//     if (!(e.buttons & 1)) return;
//     let context = context_list[context_list.length-1]
//     context.beginPath();
//     context.arc(e.offsetX, e.offsetY, 7.5, 0, Math.PI * 2);
//     context.lineWidth = 5;
//     context.strokeStyle = "black";
//     context.stroke();
//     console.log("move", e.offsetX, e.offsetY)
// });


function create_new_canvas(width, height){
    this.newCanvasSegment = document.createElement("div");
    this.newCanvasSegment.classList.add("canvas_segment");
    board.appendChild(newCanvasSegment);

    this.newCanvas = document.createElement("canvas");
    this.newCanvas.classList.add("canvas");
    this.newCanvas.width = width;
    this.newCanvas.height = height;
    this.newCanvasSegment.appendChild(newCanvas);

    this.newDeleteButton = document.createElement("button");
    this.newDeleteButton.innerHTML = "remove";
    this.newCanvasSegment.appendChild(newDeleteButton);
    
    this.newDeleteButton.addEventListener("click", ()=>{
        this.newCanvasSegment.remove();
    })

    this.context = newCanvas.getContext("2d");
    this.newCanvas.addEventListener('mousedown', ()=>{
        this.isDragging = true;
    })
    this.newCanvas.addEventListener('mouseup', ()=>{
        this.isDragging = false;
    })

    this.newCanvas.addEventListener("mousemove", (e) => {
        if (!(e.buttons & 1)) return;
        this.context.beginPath();
        this.context.arc(e.offsetX, e.offsetY, 7.5, 0, Math.PI * 2);
        this.context.lineWidth = 5;
        this.context.strokeStyle = "black";
        this.context.stroke();
        console.log("move", e.offsetX, e.offsetY)
    });

    return newCanvas
}