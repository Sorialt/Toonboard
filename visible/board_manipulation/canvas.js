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
export {create_new_canvas};