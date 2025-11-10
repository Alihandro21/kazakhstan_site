const translations = {
  astana: {
    ru: {
      name: "Астана",
      img: "https://www.akorda.kz/public/assets/media/uploadMedia/1722433963_photo_5282947874914688827_y.jpg",
      desc: "Столица Казахстана с футуристической архитектурой и современной атмосферой.",
      places: [
        { 
          name: "Байтерек", 
          img: "https://religions-congress.org/data/media/news/images/bff8f07574df5787b367f3c64969ba79.jpg",
          desc: "Символ Астаны, символизирующий древо жизни и солнечную энергию."
        },
        { 
          name: "Хан Шатыр", 
          img: "https://s.zagranitsa.com/images/guides/20806/original/97e82fb7d5f68558503a496da87d93f4.jpg?1453281283",
          desc: "Уникальный торгово-развлекательный центр в форме шатра.",

         }
      ]
    },
    en: {
      name: "Astana",
      desc: "The capital of Kazakhstan with modern architecture.",
      img: "https://www.akorda.kz/public/assets/media/uploadMedia/1722433963_photo_5282947874914688827_y.jpg",
      places: [
        {
          name: "Baiterek",
          img: "https://religions-congress.org/data/media/news/images/bff8f07574df5787b367f3c64969ba79.jpg",
          desc: "A symbol of Astana, representing the tree of life and the sun."
        },
        {
          name: "Khan Shatyr",
          img: "https://s.zagranitsa.com/images/guides/20806/original/97e82fb7d5f68558503a496da87d93f4.jpg?1453281283",
          desc: "A unique shopping and entertainment center shaped like a tent."
        }
      ]
  
    }
  },
  almaty: {
    ru: {
      name: "Алматы",
      img: "https://m.ticketon.kz/files/images/72_main.jpg",
      desc: "Культурная столица Казахстана у подножия гор Заилийского Алатау.",
      places: [
        {
          name: "Кок Тобе",
          img: "https://koktobe.com/storage/cards/October2024/xV7PHruZ4eyKBPc4OMoU.png",
          desc: "Живописная гора с панорамным видом на город и парк развлечений."
        },
        {
          name: "Медеу",
          img: "https://visitalmaty.kz/wp-content/uploads/2021/11/%D0%9C%D0%B5%D0%B4%D0%B5%D1%83-scaled-e1642653334143.jpg",
          desc: "Высокогорный каток, известный на весь мир своими спортивными рекордами."
        }
      ]
    },
    en: {
      name: "Almaty",
      img: "img/almaty.jpg",
      desc: "The former capital and cultural center of the country.",
      places: [
        {
          name: "Kok Tobe",
          img: "https://koktobe.com/storage/cards/October2024/xV7PHruZ4eyKBPc4OMoU.png",
          desc: "A scenic mountain with panoramic views and a fun park."
        },
        {
          name: "Medeu",
          img: "https://visitalmaty.kz/wp-content/uploads/2021/11/%D0%9C%D0%B5%D0%B4%D0%B5%D1%83-scaled-e1642653334143.jpg",
          desc: "A high-altitude ice rink famous for world records."
        }
      ]
    }
  },
  shymkent: {
    ru: {
      name: "Шымкент",
      img: "https://www.gov.kz/uploads/2024/6/25/c3c7e417aae7196ad0a7efeb3e033de7_original.228547.JPG",
      desc: "Южный город с богатой историей и теплым климатом.",
      places: [
        {
          name: "Этнопарк «Кен-Баба»",
          img: "https://yujanka.kz/wp-content/uploads/2018/05/12164.jpg",
          desc: "Парк в центре города с уникальной архитектурой, фонтанами и зонами отдыха."
        },
        {
          name: "Мавзолей Ходжи Ахмеда Ясави",
          img: "https://wikipoints.ru/photos/middle/1528_4e78f.jpg",
          desc: "Знаменитый мавзолей в Туркестане, недалеко от Шымкента — святыня и архитектурный шедевр."
        }
      ]
    },
    en: {
      name: "Shymkent",
      img: "img/shymkent.jpg",
      desc: "A southern city with a rich history.",
      places: [
        {
          name: "Ken-Baba Ethnopark",
          img: "https://yujanka.kz/wp-content/uploads/2018/05/12164.jpg",
          desc: "A popular city park with ethnic architecture, fountains, and playgrounds."
        },
        {
          name: "Mausoleum of Khoja Ahmed Yasawi",
          img: "https://wikipoints.ru/photos/middle/1528_4e78f.jpg",
          desc: "A UNESCO World Heritage site and one of the most important monuments in Turkestan."
        }
      ]
    }
  }
};

let currentLanguage = 'ru';
let currentCity = null;

function setLanguage(lang) {
  currentLanguage = lang;

  const infoBox = document.getElementById("infoBox");
  if (infoBox.style.display === "block" && currentCity) {
    showInfo(currentCity);
  }
}

function showInfo(cityKey) {
  currentCity = cityKey;
  const city = translations[cityKey][currentLanguage];

  const infoBox = document.getElementById("infoBox");
  const cityImage = document.getElementById("cityImage");
  const cityTitle = document.getElementById("cityTitle");
  const cityDesc = document.getElementById("cityDesc");

  cityImage.src = city.img;
  cityTitle.textContent = city.name;
  cityDesc.textContent = city.desc;

  infoBox.style.display = "block";


  setTimeout(() => {
    infoBox.classList.add("show");
  }, 10);


  document.querySelectorAll(".city").forEach(dot => {
    dot.style.pointerEvents = "none";
  });


  const cityDot = document.querySelector(`.city[data-name="${cityKey}"]`);
  const mapInner = document.getElementById("mapInner");

  if (cityDot && mapInner) {
    const left = cityDot.style.left;
    const top = cityDot.style.top;
    mapInner.style.transformOrigin = `${left} ${top}`;
    mapInner.style.transform = "scale(1.3)";
  }
  const placesContainer = document.getElementById("cityPlaces");
placesContainer.innerHTML = "";

if (city.places && city.places.length > 0) {
  city.places.forEach(place => {
    const placeDiv = document.createElement("div");
    placeDiv.innerHTML = `
      <h4>${place.name}</h4>
      <img src="${place.img}" alt="${place.name}" style="width: 100%; height: 150px; object-fit: cover; border-radius: 8px; margin-bottom: 10px;">
      <p style="font-size: 0.9em; margin-top: 5px;">${place.desc}</p>
    `;
    placesContainer.appendChild(placeDiv);
  });
}
}

function closeInfoBox() {
  const infoBox = document.getElementById("infoBox");
  infoBox.classList.remove("show");

  
  setTimeout(() => {
    infoBox.style.display = "none";
  }, 300);

  
  const mapInner = document.getElementById("mapInner");
  mapInner.style.transform = "scale(1)";

  
  document.querySelectorAll(".city").forEach(dot => {
    dot.style.pointerEvents = "auto";
  });
}
const detailedInfo = {
  astana: {
    title: "Астана",
    places: [
      { name: "Байтерек", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Baiterek_tower%2C_Astana.jpg/800px-Baiterek_tower%2C_Astana.jpg" },
      { name: "Хан Шатыр", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Khan_Shatyr_Nur-Sultan.jpg/800px-Khan_Shatyr_Nur-Sultan.jpg" }
    ]
  },
  almaty: {
    title: "Алматы",
    places: [
      { name: "Медеу", img: "https://upload.wikimedia.org/wikipedia/commons/9/90/Medeu_ice_rink.jpg" },
      { name: "Кок-Тобе", img: "https://upload.wikimedia.org/wikipedia/commons/d/d7/Kok-Tobe_hill_Almaty.jpg" }
    ]
  },
  shymkent: {
    title: "Шымкент",
    places: [
      { name: "Этноаул", img: "https://upload.wikimedia.org/wikipedia/commons/7/76/Shymkent_Ethno_Village.jpg" },
      { name: "Парк Абая", img: "https://upload.wikimedia.org/wikipedia/commons/b/b5/Abay_Park_Shymkent.jpg" }
    ]
  }
};

