const aziz = document.querySelector(".mahmud");
fetch("https://fakestoreapi.com/products?limit=10")
.then(savol => savol.json())
.then(ovqat => {
    function renderUser(uder){
        aziz.innerHTML = "";
        ovqat.map(obyekt => {
            const newLi = document.createElement("li");
            newLi.innerHTML = `
              <img src="${obyekt.image}" alt="" width="100">
            <h3>${obyekt.title}</h3>
            <h4>${obyekt.descriptio}</h4>
            <P>${obyekt.price}<button>Sotib olish</button></P>
            `
            aziz.appendChild(newLi)
        })
    }
    renderUser(ovqat)
})
.catch(error => console.log("xato 404"));    