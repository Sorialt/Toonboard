//const event_card_title = document.querySelector("#event_card_title_initial");
//const event_card_text = document.querySelector("#event_card_text_initial")

//event_card_text.innerHTML="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
//event_card_title.innerHTML="Initial Title";

//const event_card = document.querySelector(".event_card")
const board = document.querySelector("#board");

const button_add_canvas = document.querySelector("#button_add_canvas");

button_add_canvas.addEventListener("click", () =>{
    create_new_canvas(window.innerWidth*0.8, window.innerHeight*0.8);
});

function create_new_canvas(width, height){
    let newCanvasSegment = document.createElement("div");
    newCanvasSegment.classList.add("canvas_segment");
    board.appendChild(newCanvasSegment);

    let newCanvas = create_canvas(width, height);
    newCanvasSegment.appendChild(newCanvas);

    //testing purposes
    //let newCardText = document.createTextNode("temp new card text");
    //newCanvasSegment.appendChild(newCardText);
}


function create_canvas(width, height){
    let canvas = document.createElement("canvas");
    canvas.classList.add("canvas")
    canvas.width = width;
    canvas.height = height;
    return canvas;
}