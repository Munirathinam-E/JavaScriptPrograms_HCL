let countriesData = [];

fetch("https://restcountries.com/v3.1/all?fields=name,capital,flags,currencies,population")
  .then(res => res.json())
  .then(data => {
    countriesData = data;
    display(data);
  });

document.getElementById("search").addEventListener("input", searchCountry);

function searchCountry() {
  const value = document.getElementById("search").value.toLowerCase();
  const filter = document.getElementById("filter").value;

  const result = countriesData.filter(c =>
    c[filter]?.toString().toLowerCase().includes(value)
  );

  display(result);
}

function display(data) {
  const div = document.getElementById("countries");
  div.innerHTML = "";

  data.forEach(c => {
    div.innerHTML += `
      <h4>${c.name.common}</h4>
      <p>Capital: ${c.capital?.[0]}</p>
      <p>Region: ${c.region}</p>
      <img src="${c.flags.png}" width="80"><hr>
    `;
  });
}
