document.getElementById("loadBtn").addEventListener("click", fetchCountries);

function fetchCountries() {
  fetch("https://restcountries.com/v3.1/all?fields=name,flags,population,region")
    .then(response => {
      if (!response.ok) {
        throw new Error("API Error");
      }
      return response.json();
    })
    .then(data => displayCountries(data))
    .catch(error => console.log(error));
}

function displayCountries(countries) {
  const container = document.getElementById("countries");
  container.innerHTML = "";

  countries.forEach(country => {
    const div = document.createElement("div");

    div.innerHTML = `
      <h3>${country.name.common}</h3>
      <img src="${country.flags.png}" width="100">
      <p>Population: ${country.population}</p>
      <p>Region: ${country.region}</p>
      <hr>
    `;

    container.appendChild(div);
  });
}
