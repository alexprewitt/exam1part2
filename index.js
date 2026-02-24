
const url = "https://api.imgflip.com/get_memes";

function getMemes(url){
    return fetch(url)
    .then(function(response){
        console.log(response);
        return response.json();
    })
    .then(function(data){
        return data.data.memes;
    });
}

function displayMemes(){
    getMemes(url).then((memes) => {
        let html = "<table><tr><th>Name</th><th>URL</th></tr>";
        memes.forEach((meme) => {
            let name = meme.name;
            let memeUrl = meme.url;
            html += `<tr><td>${name}</td><td><a href="${memeUrl}">${memeUrl}</a></td></tr>`;
        });
        html += "</table>";
        document.getElementById("memeTable").innerHTML = html;
    });
}