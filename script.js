let totalPrice=0

function additem(){
    let addItemButton=document.querySelectorAll(".add-item-button")
    addItemButton.forEach(
        button=>{
            button.addEventListener("click",()=>{
                button.style.display="none"
                let removeButton=button.parentElement.querySelector(".remove-item-button")
                removeButton.style.display="block"
                let cartBody=document.querySelector(".cart-body")
                cartBody.style.display="none"

                let serviceItem=button.parentElement;
                let serviceName=serviceItem.querySelector(".service-name").innerText
                let servicePrice=serviceItem.querySelector(".service-amount").innerText
                let price = Number(servicePrice.replace("₹", ""));

                let tbody=document.querySelector(".table tbody")
                let row=document.createElement("tr")
                row.innerHTML=`
                <td>${tbody.children.length+1}</td>
                <td>${serviceName}</td>
                <td>${servicePrice}</td>
                </hr>
                `
                tbody.appendChild(row)
                totalPrice+=price
                document.getElementById("final").innerText=totalPrice.toFixed(2);

                let bookNowButton=document.querySelector(".book-now-button")
                bookNowButton.style.backgroundColor="blue"

                let redMessage=document.querySelector(".red");
                redMessage.style.display = "none";
                
            })
        }
    )
}
function removeitem(){
    let removeItemButton=document.querySelectorAll(".remove-item-button")
    removeItemButton.forEach(
        button=>{
            button.addEventListener("click",()=>{
                button.style.display="none"
                let addButton=button.parentElement.querySelector(".add-item-button")
                addButton.style.display="block"

                let serviceItem=button.parentElement
                let serviceName=serviceItem.querySelector(".service-name").innerText;
                let servicePrice=serviceItem.querySelector(".service-amount").innerText;
                let price=Number(servicePrice.replace("₹", "")); 

                let tbody=document.querySelector(".table tbody");
                let rows=tbody.querySelectorAll("tr");
                rows.forEach(row=>{
                    if(row.children[1].innerText===serviceName){
                        row.remove();
                    }
                });
                totalPrice -= price;
                document.getElementById("final").innerText = totalPrice.toFixed(2);

                let updatedRows=tbody.querySelectorAll("tr");
                updatedRows.forEach((row, index)=>{
                    row.children[0].innerText=index+1;
                });
                if(tbody.children.length===0) {
                    document.querySelector(".cart-body").style.display="block";
                    let bookNowButton=document.querySelector(".book-now-button")
                    bookNowButton.style.backgroundColor="rgb(174, 174, 250)"
                }
            })
        }
    )
}
function booknow(){
    let bookingForm=document.querySelector("#booking-form");
    let redMessage=document.querySelector(".red");
    let greenMessage=document.querySelector(".green");
    bookingForm.addEventListener("submit",(event)=>{
        redMessage.style.display = "none";
        greenMessage.style.display = "none";
        let tbody = document.querySelector(".table tbody");
        if(tbody.children.length===0){
            event.preventDefault();
            redMessage.style.display="block";
        }
        else{
            greenMessage.style.display="block";
        }
    });
}

additem()
removeitem()
booknow()