let timer = 0;


document.getElementById("startTimer").addEventListener("click", function(startTimer) {
    interval = setInterval(function() {
        timer += 1;
        document.getElementById("display").innerHTML = timer;
    } , 1000);
});

document.getElementById("stopTimer").addEventListener("click", function(stopTimer) {
    interval = clearInterval(interval);
    document.getElementById("display").innerHTML = timer;
});

document.getElementById("resetTimer").addEventListener("click", function(resetTimer) {
    interval = clearInterval(interval);
    timer = 0;
    document.getElementById("display").innerHTML = timer;
});
