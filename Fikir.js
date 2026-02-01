let arr = [];

function goster() {
    let res = document.getElementById('res');
    let n = document.getElementById('n');

    arr.push(n.value);
    n.value = ""; 

   
    res.innerHTML = "";
    arr.forEach(comment => {
        res.innerHTML += `<p class="text-gray-700 my-2">- ${comment}</p>`;
    });
}
