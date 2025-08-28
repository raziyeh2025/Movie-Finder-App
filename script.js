const input = document.getElementById("input-title");
const btnSearch = document.getElementById("btn-search");
const divResult = document.getElementById("div-result");
const ApiURL = "http://www.omdbapi.com/?apikey=";
const ApiKey = "852dc9a0";
btnSearch.addEventListener("click", async function Search() {
  const name = input.value.trim();
  divResult.innerHTML = "Searching ...";

  if (name === "") {
    divResult.innerHTML = "Please enter a title!";
    return;
  }
  try {
    const response = await fetch(ApiURL + ApiKey + "&s=" + name);
    const data = await response.json();
    if (data.Response === "False") {
      divResult.innerHTML = "No movie has found!";
      return;
    }
    divResult.innerHTML = "";

    data.Search.forEach((element) => {
      var pic = element.Poster !== "N/A" ? element.Poster : "default.jpg";
      var node = document.createElement("div");
      node.innerHTML = ` <div class="tile">
                <img class="poster" src="${pic}" >
                <div><span class="title">Name:</span><span>${element.Title}</span></div>
                <div><span class="title">Year:</span><span>${element.Year}</span></div>
                <div><span class="title">Type:</span><span>${element.Genre}</span></div>
            </div>`;
      divResult.appendChild(node);
    });
  } catch (error) {
    divResult.innerHTML = error; //"Error in fetching data";
  }
});
