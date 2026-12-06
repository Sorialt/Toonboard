//import { create_new_canvas } from "./board_manipulation/canvas";

const board = document.querySelector("#board");

const button_add_canvas = document.querySelector("#button_add_canvas");
const button_print = document.querySelector("#button_print");

let selected_tool;
let last_x, last_y;
let pen_down = false;

button_add_canvas.addEventListener("click", () =>{
   create_new_canvas(window.innerWidth*0.4, window.innerWidth*0.64);
});
button_print.addEventListener("click", () =>{
   window.print();
});

document.addEventListener("mouseup", ()=>{
    pen_down=false;
})
document.addEventListener("mousedown", ()=>{
    pen_down=true;
})

document.addEventListener('mousemove', (e)=>{
    //if (!(e.buttons & 1)) return;
    if (pen_down==false) {
        last_x = undefined;
        last_y = undefined;
        return;
    }


    const canvas = document.elementFromPoint(e.clientX, e.clientY)
        ?.closest("canvas");
    if (!canvas) return;

    const context = canvas.getContext("2d");
    const rect = canvas.getBoundingClientRect();

    const x = (e.clientX - rect.left) * (canvas.width / rect.width);
    const y = (e.clientY - rect.top) * (canvas.height / rect.height);

    context.beginPath();
    last_x != undefined ? context.moveTo(last_x, last_y) : context.moveTo(x, y)
    context.lineTo(x,y);
    last_x = x;
    last_y = y;
    // context.arc(x, y, 7.5, 0, Math.PI * 2);
    context.lineWidth = 5;
    context.strokeStyle = "black";
    context.stroke();
    context.closePath()

    
    console.log("move", e.offsetX, e.offsetY)
})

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
    this.newDeleteButton.type = "button";
    this.newDeleteButton.classList.add("button_remove_canvas");
    this.newDeleteButton.innerHTML = "remove";
    this.newCanvasSegment.appendChild(newDeleteButton);
    
    const deleteButtons = document.querySelectorAll(".button_remove_canvas");
    for (let deleteButton of deleteButtons){
        deleteButton.addEventListener("click", function(){
            this.parentNode.remove(this.parentNode);
        })
    }

    // this.newDeleteButton.addEventListener("click", ()=>{
    //     //this.newCanvasSegment.remove();
    //     this.parentNode.parentNode.removeChild(this.parentNode);
    // })

    return newCanvas
}