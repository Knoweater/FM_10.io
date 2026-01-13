let datajs;

function fe(tar) {
  fetch('data.json') 
  .then(res => res.json())
  .then(data => {
    ChangeTime(data, tar);
  })
}

function ChangeTime(data, tar) {
  let p = 0;
  datajs = data;

  if (tar == 'Weekly') {
    for (let iter = 1; iter <= 12; iter++) {
      let vari = document.getElementById(`${iter}`);

      vari.innerHTML = datajs[p].timeframes.weekly.current;
      iter++;
      vari = document.getElementById(`${iter}`);
      vari.innerHTML = datajs[p].timeframes.weekly.previous;
      p++;
    }
  }

  if (tar == 'Monthly') {
    for (let iter = 1; iter <= 12; iter++) {
      let vari = document.getElementById(`${iter}`);

      vari.innerHTML = datajs[p].timeframes.monthly.current;
      iter++;
      vari = document.getElementById(`${iter}`);
      vari.innerHTML = datajs[p].timeframes.monthly.previous;
      p++;
    }
  }

  if (tar == 'Daily') {
    for (let iter = 1; iter <= 12; iter++) {
      let vari = document.getElementById(`${iter}`);

      vari.innerHTML = datajs[p].timeframes.daily.current;
      iter++;
      vari = document.getElementById(`${iter}`);
      vari.innerHTML = datajs[p].timeframes.daily.previous;
      p++;
    }
  }
}

let time = document.getElementById('times');
let time1 = document.getElementById('uls');
var previousElement;

time.addEventListener('click', (ev) => fe(ev.target.id));
time1.addEventListener('click', (ev) => LightenChoosenPeriod(ev.target.id));

function LightenChoosenPeriod(choice) {
  let choosenElement = document.getElementById(choice);
  choosenElement.style.color = 'white';

  if (previousElement != choosenElement && previousElement != undefined) {
    previousElement.style.color = 'hsl(235, 45%, 61%)';
  }
  
  previousElement = choosenElement;
}


