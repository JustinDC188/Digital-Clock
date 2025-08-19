//gets the html id and stores it to a variable

let hours = document.getElementById('hours'); 
let minutes = document.getElementById('minutes');
let seconds = document.getElementById('seconds');
let midDay = document.getElementById('midday');

//sets the interval of time every second
setInterval(()=>{

let timeFrame = new Date(); //store a variable with the value of the current date




let currentHours = timeFrame.getHours(); // stores the hours of the current date in a vaiable.

currentHours = currentHours % 12; //save the 
currentHours = currentHours ? currentHours : 12; 

hours.textContent = currentHours; //set the text content of the html to the current hour.
minutes.textContent  = (timeFrame.getMinutes()<10?'0':'') + timeFrame.getMinutes();//sets the minutes of time of the html element. If the condition is not met a 0 is added at the front.
seconds.textContent = (timeFrame.getSeconds()<10?'0':'') + timeFrame.getSeconds();//sets the seconds of time of the html element. If the condition is not met a 0 is added at the front.


if(timeFrame.getHours() >= 12){ 
  midDay.innerHTML = 'PM';
}else{
  midDay.textContent = 'AM';
}

},1000)
