// --- DATA FÖR LUCKORNA -----------------------------------

const doorsData = [
  {
    day: 1,
    title: "Fest",
    img: "Images/1-1.jpg",
    text: "Det hela började våren 2019. Fest på fest. På bilden ser du mig som du aldrig kommer se mig igen. Någon månad senare är vi på fest hos Anna och jag har som plan att kyssa dig innan kvällen är över, men ett smått sammanbrott kommer emellan. Vilken tur att det inte var kört ändå!\nIkväll är jag på julbord, så skicka ett sms när du vill ha mat så beställer jag hem något gott."
  },
  {
    day: 2,
    title: "Du är underbar",
    img: "Images/2-1.png",
    text: "Idag vill jag bara påminna dig om hur otroligt fin du är, både på insidan och utsidan."
  },
  {
    day: 3,
    title: "Mitt val",
    img: ["Images/3-1.jpg", "Images/3-2.jpg", "Images/3-3.jpg"],
    text: "Tredje dagen: om jag fick välja om varje dag, skulle jag fort farande välja dig."
  },
  {
    day: 4,
    title: "Du klarar det",
    img: "Images/4-1.jpg",
    text: "En liten påminnelse: du klarar mer än du tror. Jag hejar alltid på dig."
  },
  {
    day: 5,
    title: "Något extra",
    img: "Images/5-1.jpg",
    text: "Idag tycker jag att du är värd något extra, bara för att du är du."
  },
  {
    day: 6,
    title: "Vardagsmys",
    img: ["Images/6-1.jpg", "Images/6-2.jpeg", "Images/6-3.jpeg"],
    text: "Jag älskar våra små vardagsrutiner – de är mitt favoritställe att vara på."
  },
  {
    day: 7,
    title: "Tack",
    img: "Images/7-1.jpg",
    text: "Du får även trötta dagar att kännas mindre tunga. Tack för det."
  },
  {
    day: 8,
    title: "Ditt skratt",
    img: "Images/8-1.jpg",
    text: "Ditt riktiga skratt är bättre än alla skratt-ikoner i telefonen."
  },
  {
    day: 9,
    title: "Början",
    img: ["Images/9-1.jpg", "Images/9-2.jpg", "Images/9-3.jpg", "Images/9-4.jpg"],
    text: "En dag ska vi se tillbaka på den här tiden och tänka: det där var början på något stort."
  },
  {
    day: 10,
    title: "Min favorit",
    img: "Images/10-1.jpg",
    text: "Tionde luckan: du är min favoritperson att berätta saker för. Alltid."
  },
  {
    day: 11,
    title: "Mys",
    img: ["Images/11-1.jpg", "Images/11-2.jpg", "Images/11-3.jpg", "Images/11-4.jpg", "Images/11-5.jpg"],
    text: "Om mys var en person, skulle det vara du."
  },
  {
    day: 12,
    title: "Halvvägs",
    img: ["Images/12-1.jpg", "Images/12-2.jpg"],
    text: "Halvvägs till julafton – men jag är redan helnöjd bara för att jag har dig."
  },
  {
    day: 13,
    title: "Lucia",
    img: "Images/13-1.jpg",
    text: "Luciadagen: du är minst lika ljus och fin som alla luciatåg tillsammans."
  },
  {
    day: 14,
    title: "Du är älskad",
    img: ["Images/14-1.jpg", "Images/14-2.jpg", "Images/14-3.jpg"],
    text: "Idag vill jag att du tänker på en sak: du är älskad. Punkt."
  },
  {
    day: 15,
    title: "Framtida vintrar",
    img: "Images/15-1.jpg",
    text: "Jag ser fram emot alla framtida vintrar, just för att jag får dela dem med dig."
  },
  {
    day: 16,
    title: "En kram",
    img: ["Images/16-1.jpg", "Images/16-2.jpg", "Images/16-3.jpg", "Images/16-4.jpg", "Images/16-5.jpg"],
    text: "Om jag kunde, skulle jag ge dig en kram via den här sidan. Föreställ dig en kram här."
  },
  {
    day: 17,
    title: "Lugn",
    img: ["Images/17-1.jpg", "Images/17-2.jpg", "Images/17-3.jpg"],
    text: "Du gör mig lugn på ett sätt jag inte visste att jag behövde."
  },
  {
    day: 18,
    title: "Trygghet & äventyr",
    img: ["Images/18-1.jpg", "Images/18-2.jpg", "Images/18-3.jpg"],
    text: "Tänk att en person kan vara både trygghet och äventyr samtidigt. Det är du."
  },
  {
    day: 19,
    title: "Finaste presenten",
    img: ["Images/19-1.jpg", "Images/19-2.jpg", "Images/19-3.jpg", "Images/19-4.jpg"],
    text: "Snart jul – men du är redan den finaste presenten."
  },
  {
    day: 20,
    title: "Mer för varje dag",
    img: ["Images/20-1.jpg", "Images/20-2.jpg", "Images/20-3.jpg"],
    text: "Tjugo dagar in, och jag tycker om dig mer för varje dag som går."
  },
  {
    day: 21,
    title: "Vinterkvällar",
    img: ["Images/21-1.jpg", "Images/21-2.jpg"],
    text: "Vinterkvällar är som bäst när du är med."
  },
  {
    day: 22,
    title: "Skratt",
    img: ["Images/22-1.jpg", "Images/22-2.jpg", "Images/22-3.jpg", "Images/22-4.jpg", "Images/22-5.jpg", "Images/22-6.jpg"],
    text: "Tack för alla gånger du får mig att skratta åt helt orimliga saker."
  },
  {
    day: 23,
    title: "Alla jular",
    img: ["Images/23-1.jpg", "Images/23-2.jpg", "Images/23-3.jpg"],
    text: "Dan före dopparedan – jag längtar efter alla jular vi har framför oss."
  },
  {
    day: 24,
    title: "God jul",
    img: "Images/24-1.jpg",
    text: "God jul. Tack för att du är du, och för att jag får vara med dig. Jag älskar dig."
  }
];

// --- BYGG KALENDERN ---------------------------------------

document.addEventListener("DOMContentLoaded", () => {
  const calendarGrid = document.getElementById("calendarGrid");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalImage = document.getElementById("modalImage");
  const modalText = document.getElementById("modalText");
  const modalDayLabel = document.getElementById("modalDayLabel");
  const modalTitle = document.getElementById("modalTitle");
  const modalClose = document.getElementById("modalClose");

  // Slumpa ordningen med fast seed (samma ordning varje gång)
  function seededShuffle(array, seed = 12345) {
    const arr = [...array];
    let random = seed;
    for (let i = arr.length - 1; i > 0; i--) {
      random = (random * 9301 + 49297) % 233280;
      const j = Math.floor((random / 233280) * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }
  
  const shuffledDoors = seededShuffle(doorsData);

  // Skapa luckor från shuffledDoors
  shuffledDoors.forEach(entry => {
    const door = document.createElement("button");
    door.className = "door";
    door.type = "button";

    door.innerHTML = `
      <span class="door-day">${entry.day}</span>
    `;

    // Klick-event för att öppna modal
    door.addEventListener("click", () => {
      if (!door.disabled) {
        modalDayLabel.textContent = entry.day;
        modalTitle.textContent = entry.title || "En liten hälsning";
        
        // Hantera enkel bild eller flera bilder
        const images = Array.isArray(entry.img) ? entry.img : [entry.img];
        let currentImageIndex = 0;
        
        const updateImage = () => {
          modalImage.src = images[currentImageIndex];
          const imageCounter = document.getElementById("imageCounter");
          const imagePrev = document.getElementById("imagePrev");
          const imageNext = document.getElementById("imageNext");
          
          if (images.length > 1) {
            imageCounter.textContent = `${currentImageIndex + 1} / ${images.length}`;
            imageCounter.style.display = "block";
            imagePrev.style.display = "block";
            imageNext.style.display = "block";
          } else {
            imageCounter.style.display = "none";
            imagePrev.style.display = "none";
            imageNext.style.display = "none";
          }
        };
        
        updateImage();
        
        // Navigation handlers
        const prevHandler = () => {
          currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
          updateImage();
        };
        const nextHandler = () => {
          currentImageIndex = (currentImageIndex + 1) % images.length;
          updateImage();
        };
        
        document.getElementById("imagePrev").onclick = prevHandler;
        document.getElementById("imageNext").onclick = nextHandler;
        
        modalBackdrop.classList.add("active");
        
        // Typewriter-effekt för texten
        modalText.textContent = "";
        let charIndex = 0;
        const typewriterInterval = setInterval(() => {
          if (charIndex < entry.text.length) {
            modalText.textContent += entry.text[charIndex];
            charIndex++;
          } else {
            clearInterval(typewriterInterval);
          }
        }, 30); // 30ms per bokstav
        
        if (!door.classList.contains("opened")) {
          door.classList.add("opened");
        }
      }
    });

    calendarGrid.appendChild(door);
  });

  // --- Modal-hantering ------------------------------------

  function closeModal() {
    modalBackdrop.classList.remove("active");
  }

  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // --- Snö-effekt -----------------------------------------

  const snowContainer = document.querySelector(".snow");
  const SNOWFLAKE_COUNT = 60;

  for (let i = 0; i < SNOWFLAKE_COUNT; i++) {
    const flake = document.createElement("div");
    flake.className = "snowflake";
    flake.style.left = Math.random() * 100 + "vw";
    flake.style.animationDuration = 8 + Math.random() * 7 + "s";
    flake.style.animationDelay = Math.random() * 8 + "s";
    flake.style.opacity = 0.4 + Math.random() * 0.6;
    const size = 3 + Math.random() * 4;
    flake.style.width = size + "px";
    flake.style.height = size + "px";
    snowContainer.appendChild(flake);
  }

  // --- Lås luckor efter datum ------------------
  const today = new Date(2025, 11, 24); // TEST: Simulera 5 december (ta bort denna rad senare!)
  // const today = new Date(); // Avkommenterad för test
  const currentDay = today.getDate();
  const currentMonth = today.getMonth(); // 0 = jan, 11 = dec

  if (currentMonth === 11) { // december
    const doorButtons = calendarGrid.querySelectorAll(".door");
    doorButtons.forEach((door, index) => {
      const day = shuffledDoors[index].day;
      if (day > currentDay) {
        door.disabled = true;
        door.style.opacity = 0.55;
        door.style.cursor = "not-allowed";
      }
    });
  }
});
