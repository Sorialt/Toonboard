//import { create_new_canvas } from "./board_manipulation/canvas";

const board = document.querySelector("#board");

const button_add_canvas = document.querySelector("#button_add_canvas");
const button_print = document.querySelector("#button_print");
const button_undo = document.querySelector("#button_undo");
const button_eraser = document.querySelector("#button_eraser");
const button_pencil = document.querySelector("#button_pencil");
button_pencil.style.backgroundColor = "cornflowerblue";

let selected_tool = "pencil", selected_color = "black";
let last_x, last_y;
let pen_down = false, was_drawing = false, recent_canvas;
let snapshots = [];
let canvascount = 0;

button_add_canvas.addEventListener("click", (e) =>{
   create_new_canvas(window.innerWidth*0.4, window.innerWidth*0.64);
   if (canvascount == 0){
    recent_canvas = document.elementFromPoint(e.clientX, e.clientY)
        ?.closest("canvas");
    storedo()
   }
    canvascount ++;
});
button_print.addEventListener("click", () =>{
   window.print();
});

button_eraser.addEventListener("click", () =>{
   selected_tool="eraser";
    button_eraser.style.backgroundColor = "cornflowerblue";
    button_pencil.style.backgroundColor = ""
});
button_pencil.addEventListener("click", () =>{
   selected_tool="pencil";
    button_eraser.style.backgroundColor = ""
    button_pencil.style.backgroundColor = "cornflowerblue";
});
button_undo.addEventListener("click", ()=>{
    undo(); //else do nothing
})

document.addEventListener("mouseup", ()=>{
    pen_down=false;
    if (was_drawing) storedo()
    was_drawing = false;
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
    if (recent_canvas != canvas){
        last_x = undefined;
        last_y = undefined;
        storedo();
    }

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
    selected_tool == "pencil" ? context.lineWidth = 5 : context.lineWidth = 7
    selected_tool == "pencil" ? context.strokeStyle = selected_color : context.strokeStyle = "white"
    context.stroke();
    context.closePath()
    
    was_drawing = true;
    recent_canvas = canvas;

    console.log("move", e.offsetX, e.offsetY)
})


function storedo(){
    context = recent_canvas.getContext("2d");
    if (snapshots.length >= 10) {
        const index = snapshots.indexOf(snapshots[0]);
        if (index > -1) {
        snapshots.splice(index, 1);
        }
            }
    snapshots.push([context.getImageData(0,0,recent_canvas.width,recent_canvas.height), recent_canvas])
}
function undo(){
    context = recent_canvas.getContext("2d");
    const index = snapshots.indexOf(snapshots[snapshots.length-1]);
    if (index > -1) {
    snapshots.splice(index, 1);
    snapshots[snapshots.length-1] ? recent_canvas = snapshots[snapshots.length-1][1] : recent_canvas = undefined;
    }
    if (snapshots[snapshots.length-1]) {
        context.putImageData(snapshots[snapshots.length-1][0], 0, 0);
        console.log("undid");
    }
}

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
            canvascount--;
            this.parentNode.remove(this.parentNode);
        })
    }

    // this.newDeleteButton.addEventListener("click", ()=>{
    //     //this.newCanvasSegment.remove();
    //     this.parentNode.parentNode.removeChild(this.parentNode);
    // })

    return newCanvas
}