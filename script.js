let count1 = 0;

function increment() {
    const a = document.getElementById("d1");
    count1++;
    a.innerHTML = count1;
}

function decrement() {
    const a = document.getElementById("d1");
    count1--;
    a.innerHTML = count1;
}

function reset() {
    count1=0;
    d1.innerHTML=count1
}
