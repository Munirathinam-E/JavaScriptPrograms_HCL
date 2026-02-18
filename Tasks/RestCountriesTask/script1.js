let countries=[];
fetch("https://restcountries.com/v3.1/all?fields=name,capital,flags,currencies,population,cca2").then(res=>res.json()).then(data=>{
    countries=data;
    console.log(countries);
}).catch(err=>console.log(err));
function searchCountries(){
    const value=document.getElementById("search").value.toLowerCase();
    const output=document.getElementById("output");
    output.innerHTML=""
    const filtered=countries.filter(country=>
        country.name.common.toLowerCase()===value || country.cca2.toLowerCase()===value
    );
    if(filtered.length===0){
        output.innerHTML="<p>No country found</p>";
        return;
    }
    filtered.forEach(country=>{
        output.innerHTML+=`
        <div>
        <img src="${country.flags.png}"><br>
        ${country.name.common}<br>
        ${country.cca2}<br>
        ${country.capital?country.capital[0]:"NA"}<br>
        ${country.population}<br>
        </div>`
    })
}