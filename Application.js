const temparaturefield=document.querySelector(".weather1");
const cityfield=document.querySelector(".weather2 p");
const datefield=document.querySelector(".weather2 span");
const Emojifield=document.querySelector(".weather3 img");
const weatherfield=document.querySelector(".weather3 span");
const searchfield=document.querySelector(".search");
const form=document.querySelector("form");
let target="Kolkata"



//Current Location:---->
// function getCurrentLocation(){
//     if(navigator.geolocation){
//         navigator.geolocation.getCurrentPosition(
//             (position) => {
//                 const lat = position.coords.latitude;
//                 const lon = position.coords.longitude;

                
//                 fetchdata(`${lat},${lon}`);
//             },
//             () => {
                
//                 fetchdata("Kolkata");
//             }
//         );
//     } else {
//         fetchdata("Kolkata");
//     }
// }
//Predefind Location:---->
const fetchdata=async(target)=>{
    try{
    const url=`https://api.weatherapi.com/v1/current.json?key=e1993b4022e04301837145924260102&q=${target}`
    const response=await fetch(url);
    let data= await response.json();
    const{
        current:{temp_c,condition:{icon,text}},
        location:{name},
        location:{localtime},
        

    }=data;//It is called object destructuring
    updatedom(temp_c,name,localtime,icon,text)
    //updatedom(data.current.temp_c,data.location.name,data.location.localtime,)
}
catch(e){
    alert("Location Not Found")
}
} 
function getCurrentLocation(){
    if(navigator.geolocation){
        navigator.geolocation.getCurrentPosition(
            (position)=>{
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                fetchdata(`${lat},${lon}`); // pass coordinates
            },
            ()=>{
                alert("Location access denied");
            }
        );
    }else{
        alert("Geolocation not supported");
    }
}


function updatedom(temparature,city,date,emoji,text){
temparaturefield.innerText=temparature;
cityfield.innerText=city;
datefield.innerText=date;
Emojifield.src = "https:" + emoji;
weatherfield.innerText=text;
}
form.addEventListener("submit",(e)=>{
e.preventDefault();
target=searchfield.value.trim();
fetchdata(target);

})
//getCurrentLocation();
fetchdata(target);