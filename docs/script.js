const carsData = [
    {
        name: "Tesla Model S",
        image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=500&auto=format&fit=crop&q=80"
    },
    {
        name: "Audi R8",
        image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=500&auto=format&fit=crop&q=80"
    },
    {
        name: "BMW M5",
        image: "https://images.unsplash.com/photo-1556800262-1bd07ce1e7af?w=500&auto=format&fit=crop&q=80"
    },
    {
        name: "Mercedes Clase A",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=500&auto=format&fit=crop&q=80"
    },
    {
        name: "Ferrari F8 Tributo",
        image: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=500&auto=format&fit=crop&q=80"
    },
    {
        name: "Lamborghini Huracán",
        image: "https://images.unsplash.com/photo-1620882816933-1454c5cc8a16?w=500&auto=format&fit=crop&q=80"
    },
    {
        name: "Porsche 911",
        image: "https://images.unsplash.com/photo-1503376713208-bd2bc4aeb8fb?w=500&auto=format&fit=crop&q=80"
    },
    {
        name: "McLaren 720S",
        image: "https://images.unsplash.com/photo-1600832019374-bb1eb10c5983?w=500&auto=format&fit=crop&q=80"
    }
];

document.addEventListener("DOMContentLoaded", () => {
    const gallery = document.getElementById("car-gallery");

    carsData.forEach(car => {
        // Crear elemento de tarjeta
        const cardDiv = document.createElement("div");
        cardDiv.classList.add("car-card");

        // Crear elemento de imagen
        const imgElement = document.createElement("img");
        imgElement.src = car.image;
        imgElement.alt = car.name;

        // Crear título
        const titleElement = document.createElement("h3");
        titleElement.textContent = car.name;

        // Añadir imagen y título a la tarjeta
        cardDiv.appendChild(imgElement);
        cardDiv.appendChild(titleElement);

        // Añadir tarjeta a la galería
        gallery.appendChild(cardDiv);
    });
});
