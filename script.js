
function verifierSaisie() {
  let champemail = document.querySelector("#email");
  let champnp = document.querySelector("#np");

  if (!champemail.value.includes("@") || !champemail.value.includes(".")) {
    champemail.style.border = "2px solid red";
  } else {
    champemail.style.border = "2px solid green";
  }

  if (champnp.value.trim().length < 3) {
    champnp.style.border = "2px solid red";
  } else {
    champnp.style.border = "2px solid green";
  }
}

function analyserInscription() {
  let email = document.querySelector("#email").value.trim();
  let np = document.querySelector("#np").value.trim();

  if (np.length < 3) {
    alert("Erreur : Nom et Prénom invalide !");
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    alert("Erreur : Email invalide ! Il faut @ et .");
    return;

  }
  else {
    alert("Inscription réussie : " + np);
  }
}
