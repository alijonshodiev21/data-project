let users = document.getElementById("users");

for (let i = 0; i < data.results.length; i++) {
    let person = data.results[i];

    let card = document.createElement("div");
    card.className = "card";

    let image = document.createElement("img");
    image.src = person.picture.large;

    let name = document.createElement("h2");
    name.textContent = person.name.first + " " + person.name.last;

    let age = document.createElement("p");
    age.textContent = "Age: " + person.dob.age;

    let email = document.createElement("p");
    email.textContent = "Email: " + person.email;

    let phone = document.createElement("p");
    phone.textContent = "Phone: " + person.phone;

    let location = document.createElement("p");
    location.textContent = person.location.city + ", " + person.location.country;

    card.appendChild(image);
    card.appendChild(name);
    card.appendChild(age);
    card.appendChild(email);
    card.appendChild(phone);
    card.appendChild(location);

    users.appendChild(card);
}