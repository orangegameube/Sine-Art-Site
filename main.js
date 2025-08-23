const input = document.getElementById('noteinput');
const color_picker = document.getElementById('color');
const volume = document.getElementById('vol_slider');

//define canvas variables
var canvas = document.getElementById("canvas");
var ctx = canvas.getContext("2d");
var width = ctx.canvas.width;
var height = ctx.canvas.height;
var reset = false;

var interval = null;

var timepernote = 0;
var len = 0;




// create web audio api elements
const audioCtx = new AudioContext();
const gainNode = audioCtx.createGain();


// create Oscillator node
const oscillator = audioCtx.createOscillator();
oscillator.connect(gainNode);
gainNode.connect(audioCtx.destination);
oscillator.type = "sine";

oscillator.start();
gainNode.gain.value = 0;


function frequency(pitch) {
    freq = pitch / 10000;
    gainNode.gain.setValueAtTime(vol_slider.value, audioCtx.currentTime);
    setting = setInterval(() => {gainNode.gain.value = vol_slider.value}, 1);
    oscillator.frequency.setValueAtTime(pitch, audioCtx.currentTime);
    setTimeout(() => { clearInterval(setting); gainNode.gain.value = 0; }, ((timepernote)-10));
}

function handle() {
    reset = true
    audioCtx.resume();
    gainNode.gain.value = 0;
    var usernotes = String(input.value)
    var noteslist = []
    len = usernotes.length;
    timepernote = (6000 / len)
    for (i = 0; i < usernotes.length; i++) {
        // variable i iterates through list until final note. i allows for indexing with charat
        noteslist.push(notenames.get(usernotes.charAt(i)))
    }

    let j = 0;
    repeat = setInterval(() => {
        // arrow lets us write code on multiple lines
        if (j < noteslist.length) {
            frequency(parseInt(noteslist[j]));
            // parseint: return integers found in string
            drawWave();
        j++
        } else {
            clearInterval(repeat)
        }
    }, timepernote)
    drawWave();
}


notenames = new Map();
notenames.set("C", 261.6);
notenames.set("D", 293.7);
notenames.set("E", 329.6);
notenames.set("F", 349.2);
notenames.set("G", 392.0);
notenames.set("A", 440);
notenames.set("B", 493.9);



var counter = 0;

function drawWave(){
    clearInterval(interval);
    if (reset == true){
        ctx.clearRect(0, 0, width, height);
        // clears everything inside of our canvas, so that we get rid of any past sine waves
        x = 0;
        y = height/2;
        ctx.moveTo(x, y); 
        // move our pointer to the left-most middle of our canvas, so we always start drawing a new wave from here
        ctx.beginPath(); 
        // this method tells our computer that we’re ready to start painting!
    }
    counter = 0;
    interval = setInterval(line, 20);
    reset = false
}


function line() {
    if(counter > (timepernote / 20)) {
       clearInterval(interval);
    }
    y = height/2 + (vol_slider.value * Math.sin(x * 2 * Math.PI * freq * (0.5 * len)));
    // if we multiply the x-value we’re feeding into the sine function by a larger number (as we increase notes), 
    // we’ll get to each associated y-value faster
    ctx.lineTo(x, y);
    ctx.strokeStyle = color_picker.value;
    ctx.stroke();
    x = x + 1
    counter++;
    //increase counter by 1 to show how long interval has been run
}