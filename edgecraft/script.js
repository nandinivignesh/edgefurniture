document.addEventListener('DOMContentLoaded', function() {
        const createButton = document.getElementById('createButton');
        const buttonContainer = document.getElementById('buttonContainer');

        createButton.addEventListener('click', function() {
            const newButton = document.createElement('button');
            newButton.textContent = '!Type here to search';
            newButton.className = 'disappearingButton'; // Optional: for styling

            // newButton.addEventListener('click', function() {
            //     this.style.display = 'none'; // 'this' refers to the clicked newButton
               
            // });
            createButton.addEventListener("click",function(){
                newButton.style.display="none";
            })
            newButton.addEventListener("click",function(){
                newButton.style.display="none";
            })
            newButton.style.backgroundColor="rgb(219, 128, 49)";
            newButton.style.borderRadius="10px";
            newButton.style.width="220px";
             newButton.style.border="none";
             newButton.style.height="30px";
             newButton.style.marginTop="10px";
            buttonContainer.appendChild(newButton);
        });
    });

    document.addEventListener('DOMContentLoaded',function(){
        let add=document.getElementById("add");
        let added=document.getElementById("added");
       add.addEventListener("click",function () {

        let newbut=document.createElement('button');
        newbut.textContent="Added to Cart";
        
        newbut.addEventListener('click',function(){
             newbut.style.display="none" ; 
        })
        add.addEventListener('click',function(){
           newbut.style.display="none";
        })
        newbut.style.borderRadius="6px";
        added.appendChild(newbut);
       });
    });

    document.addEventListener("DOMContentLoaded",function(){
      let place=document.getElementById("place");
      let placed=document.getElementById("placed");
      place.addEventListener("click",function(){
       let newplaced=document.createElement("button");
       newplaced.textContent="ORDER CONFIRMED";


       newplaced.addEventListener("click",function(){
        newplaced.style.display="none";
       })
       place.addEventListener("click",function(){
        newplaced.style.display="none";
       })
       newplaced.style.marginLeft="600px";
       newplaced.style.backgroundColor="#B88E2F";
       placed.appendChild(newplaced);
       
      });
    })