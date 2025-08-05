function attendreDeuxSecondes() {
  return new Promise((resolve, reject) => {
let Done=false

    setTimeout(() => {
        if(Done){
      resolve("you did it!");
        }
    else{reject("it's an error!")}
    }, 2000);
  });
}

// Utilisation
attendreDeuxSecondes()
  .then((message) => {
    console.log("Succès :", message);
  })
  .catch((erreur) => {
    console.error("Erreur :", erreur);
  });
