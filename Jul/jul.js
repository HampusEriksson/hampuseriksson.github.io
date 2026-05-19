// --- DATA FÖR LUCKORNA -----------------------------------

const doorsData = [
  {
    day: 1,
    title: "Fest",
    img: "Images/1-1.jpg",
    text: `Det hela började våren 2019. Fest på fest. 
    På bilden ser du mig som du aldrig kommer se mig igen. 
    Någon månad senare är vi på fest hos Anna och jag har som plan att kyssa dig innan kvällen är över, 
    men ett smått sammanbrott kommer emellan. Vilken tur att det inte var kört ändå!
    
    Ikväll är jag på julbord, så skicka ett sms när du vill ha mat så beställer jag hem något gott.`,
  },
  {
    day: 2,
    title: "En kväll i Täby",
    img: "Images/2-1.png",
    text: `En vecka efter Annas fest träffas vi hemma hos dig och kollar på Hereditary. 
    Jag minns inte så mycket av filmen, men efter filmen får jag äntligen min kyss. 
    Vad sägs som att kolla på filmen igen ikväll?`,
  },
  {
    day: 3,
    title: "Inredning",
    img: ["Images/3-1.jpg", "Images/3-2.jpg", "Images/3-3.jpg"],
    text: `Ganska snabbt hjälper du till mig att fixa till min lägenhet i Bergshamra. 
    På jullovet ska vi fixa till kontoret, tillsammans, vad skoj!`,
  },
  {
    day: 4,
    title: "Ängsholmen",
    img: "Images/4-1.jpg",
    text: `Jag åker till USA i två veckor och saknar dig massor. 
    När jag kommer hem besöker jag dig på Ängsholmen ett dygn. 
    När du kommer hem så slår du världsrekord i att sova, 48 timmar i sträck. 
    Jag lagade smoothiebowl till frukost när du vaknade, det ska du få igen idag.`,
  },
  {
    day: 5,
    title: "Smak",
    img: "Images/5-1.jpg",
    text: `Du bjuder mig på finmiddag på min födelsedag på Smak i Stockholm.
    Ikväll ska jag laga trerätters hemma till dig.`,
  },
  {
    day: 6,
    title: "Amsterdam",
    img: ["Images/6-1.jpg", "Images/6-2.jpeg", "Images/6-3.jpeg"],
    text: `Precis innan Cornona stänger ner världen, hinner vi med en weekend i Amsterdam. På sista bilden ser du en frukost som 
    vi åt där, och som du ska få igen idag.`,
  },
  {
    day: 7,
    title: "Roslagsleden",
    img: "Images/7-1.jpg",
    text: `Vi börjar gå roslagsleden och på vägen stöter vi på läskiga djur.
    På tal om ingenting så ska du få McDonalds idag efter din konsert.`,
  },
  {
    day: 8,
    title: "Sushi",
    img: "Images/8-1.jpg",
    text: `Vi lagar Sushi för första gången hemma, ikväll ska vi göra det igen.`,
  },
  {
    day: 9,
    title: "Hälsoproblem",
    img: [
      "Images/9-1.jpg",
      "Images/9-2.jpg",
      "Images/9-3.jpg",
      "Images/9-4.jpg",
    ],
    text: `När man är tillsammans med mig så får man höra om massa konstiga hälsoproblem.  Ikväll ska du få en hälsosam massage.`,
  },
  {
    day: 10,
    title: "Renovering",
    img: "Images/10-1.jpg",
    text: `Såhär snygg kan man se ut när man målar ett kök. Ikväll ska vi fira nobel i Väsby, vad mysigt!`,
  },
  {
    day: 11,
    title: "Europaresa",
    img: [
      "Images/11-1.jpg",
      "Images/11-2.jpg",
      "Images/11-3.jpg",
      "Images/11-4.jpg",
      "Images/11-5.jpg",
    ],
    text: `2022 drar vi ut på en roadtrip i Europa. På sista bilden ser du en av våra frukostar, idag ska du få samma.`,
  },
  {
    day: 12,
    title: "Lägenhet",
    img: ["Images/12-1.jpg", "Images/12-2.jpg"],
    text: `I början av 2022 köper vi en lägenhet tillsammans. Vi firade det med att äta på en restaurang uppe i Råsunda.
    Ikväll ska vi gå dit igen, och sen kolla på nya Knives Out. Och oj vad blond du var där!`,
  },
  {
    day: 13,
    title: "Julgran",
    img: "Images/13-1.jpg",
    text: `Oj vilken fin gran vi hade 2022. Idag är det Lucia och vi ska fira det med jullunch hos JJ. Och vem vet, vi kanske köper en gran på vägen hem?`,
  },
  {
    day: 14,
    title: "Scam",
    img: ["Images/14-1.jpg", "Images/14-2.jpg"],
    text: `Ordet scam har blivit ett av våra internskämt. Denna flodhäst kan ju ha varit den största scammen nånsin.`,
  },
  {
    day: 15,
    title: "Romme",
    img: "Images/15-1.jpg",
    text: `Vi åker till Romme, oj vad skojsigt! Se upp i backen, en Evelina kommer farande!`,
  },
  {
    day: 16,
    title: "Roadtrip i Sverige",
    img: [
      "Images/16-1.jpg",
      "Images/16-2.jpg",
      "Images/16-3.jpg",
      "Images/16-4.jpg",
      "Images/16-5.jpg",
    ],
    text: `Roadtrip i Sverige.`,
  },
  {
    day: 17,
    title: "Djur",
    img: ["Images/17-1.jpg", "Images/17-2.jpg", "Images/17-3.jpg"],
    text: `Det är inte bara du som är kattig, utan vi har många djur som omger oss.`,
  },
  {
    day: 18,
    title: "Japan",
    img: [
      "Images/18-1.jpg",
      "Images/18-2.jpg",
      "Images/18-3.jpg",
      "Images/18-4.jpg",
      "Images/18-5.jpg",
      "Images/18-6.jpg",
      "Images/18-7.jpg",
    ],
    text: `2024 åker vi på en amazing resa med våra vänner Felix och Lina. Ikväll ska vi äta Tonkatsu.`,
  },
  {
    day: 19,
    title: "Jullov",
    img: "",
    text: `Idag är vi på jullov och det ska vi fira med att gå ut och äta middag`,
  },
  {
    day: 20,
    title: "Vidar",
    img: ["Images/20-1.jpg", "Images/20-2.jpg", "Images/20-3.jpg"],
    text: `JJ fick tidigare i år en liten Vidar, gud så gullig. Snart hoppas vi att vi har en egen liten knott. Idag ska vi cosplaya som bebis, och bara slappa, äta och sova.`,
  },
  {
    day: 21,
    title: "JJ",
    img: ["Images/19-1.jpg", "Images/19-2.jpg"],
    text: `Vi har två andra fina vänner, JJ. Idag kommer de på jullunch hos oss.`,
  },
  {
    day: 22,
    title: "Irland",
    img: [
      "Images/22-1.jpg",
      "Images/22-2.jpg",
      "Images/22-3.jpg",
      "Images/22-4.jpg",
      "Images/22-5.jpg",
      "Images/22-6.jpg",
    ],
    text: `I somras var vi på en oväntat fantastisk resa till Dublin.`,
  },
  {
    day: 23,
    title: "Darin",
    img: ["Images/23-1.jpg", "Images/23-2.jpg", "Images/23-3.jpg"],
    text: `Sommaren bjöd också på roadtrip och konsert i Göteborg.`,
  },
  {
    day: 24,
    title: "Väsby",
    img: "Images/24-1.jpg",
    text: `Julen avslutas traditionsenligt i Väsby. När vi kommer tillbaka hem efter julen finns Detroit Become Human på ditt steam konto redo att spelas.`,
  },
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
  shuffledDoors.forEach((entry) => {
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
            imageCounter.textContent = `${currentImageIndex + 1} / ${
              images.length
            }`;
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
          currentImageIndex =
            (currentImageIndex - 1 + images.length) % images.length;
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
  const today = new Date();
  const currentDay = today.getDate();
  const currentMonth = today.getMonth(); // 0 = jan, 11 = dec

  const doorButtons = calendarGrid.querySelectorAll(".door");

  if (currentMonth === 11) {
    // december - lås luckor som inte ska vara öppna än
    doorButtons.forEach((door, index) => {
      const day = shuffledDoors[index].day;
      if (day > currentDay) {
        door.disabled = true;
        door.style.opacity = 0.55;
        door.style.cursor = "not-allowed";
      }
    });
  } else {
    // inte december - lås alla luckor
    doorButtons.forEach((door) => {
      door.disabled = true;
      door.style.opacity = 0.55;
      door.style.cursor = "not-allowed";
    });
  }
});
