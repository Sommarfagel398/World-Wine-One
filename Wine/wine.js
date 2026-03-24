
async function getData(){
    try{
        const response = await fetch("https://api.sampleapis.com/wines/reds")
        const data = await response.json();
        const table = document.getElementById("users");

        data.forEach(users => {
            const row = document.createElement("tr");

            row.innerHTML = `
            <td>${users.winery}</td>
            <td>${users.wine}</td>
            <td>${users.rating.average}</td>
            <td>${users.location}</td>
            <td><img src="${users.image}" alt="${users.wine}" width="70"></td>
        
        `;

        table.appendChild(row);

     });

    }catch(error){
        console.log(error);
    }
}
getData();


