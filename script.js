//navbar
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

if (hamburger) {
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
}

//home page
// Rotating quotes
const quotes = [
  "Eat Well, Live Well",
  "Healthy Body, Healthy Mind",
  "Fuel Your Life with Balance",
  "Wellness Starts with You"
];

let quoteIndex = 0;
const quoteElement = document.getElementById("rotating-quote");

if (quoteElement) {
  setInterval(() => {
    quoteIndex = (quoteIndex + 1) % quotes.length;
    quoteElement.textContent = quotes[quoteIndex];
  }, 3000);
}

// Health Tip of the Day (date-based)
const tips = [
  "Drink at least 8 glasses of water daily.",
  "Take a 10-minute walk after meals.",
  "Get at least 7-8 hours of sleep.",
  "Include more vegetables in your diet.",
  "Stretch for 5 minutes every morning."
];

const tipElement = document.getElementById("health-tip");
if (tipElement) {
  const today = new Date().getDate();
  const tipIndex = today % tips.length;
  tipElement.textContent = tips[tipIndex];
}

// Newsletter subscription
const newsletterForm = document.getElementById("newsletter-form");
if (newsletterForm) {
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = newsletterForm.querySelector("input").value;
    localStorage.setItem("newsletterEmail", email);
    alert("Thank you for subscribing!");
    newsletterForm.reset();
  });
}


//recipes page
const recipeData = [
  {
    title: "Avocado Salad",
    category: "vegan",
    img: "images/avocado.jpg",
    ingredients: ["Avocado", "Tomatoes", "Lemon", "Salt"],
    steps: ["Cut avocado", "Mix with tomatoes", "Add lemon & salt"],
    nutrition: { Calories: 200, Protein: "3g", Carbs: "10g", Fat: "15g" }
  },
  {
    title: "Grilled Chicken",
    category: "low-carb",
    img: "images/chicken.jpg",
    ingredients: ["Chicken Breast", "Olive Oil", "Salt", "Pepper"],
    steps: ["Marinate chicken", "Grill 10 minutes each side"],
    nutrition: { Calories: 300, Protein: "30g", Carbs: "0g", Fat: "10g" }
  },
  {
  title: "Quinoa Veggie Bowl",
  category: "vegan",
  img: "images/vegie bowl.jpg",
  ingredients: ["Quinoa", "Bell Peppers", "Cucumber", "Olive Oil", "Lemon"],
  steps: ["Cook quinoa", "Chop veggies", "Mix with oil & lemon"],
  nutrition: { Calories: 250, Protein: "8g", Carbs: "40g", Fat: "7g" }
},
{
  title: "Chickpea Curry",
  category: "vegan",
  img: "images/chickpea.jpg",
  ingredients: ["Chickpeas", "Onion", "Tomato", "Coconut Milk", "Spices"],
  steps: ["Sauté onion", "Add tomato & spices", "Mix in chickpeas & coconut milk"],
  nutrition: { Calories: 280, Protein: "10g", Carbs: "35g", Fat: "12g" }
},
{
  title: "Lentil Soup",
  category: "vegan",
  img: "images/lentil.jpg",
  ingredients: ["Lentils", "Carrots", "Celery", "Garlic", "Vegetable Broth"],
  steps: ["Cook veggies", "Add lentils & broth", "Simmer until tender"],
  nutrition: { Calories: 220, Protein: "12g", Carbs: "35g", Fat: "4g" }
},
{
  title: "Stuffed Bell Peppers",
  category: "vegan",
  img: "images/peppers.jpg",
  ingredients: ["Bell Peppers", "Brown Rice", "Black Beans", "Corn", "Tomato Sauce"],
  steps: ["Cook rice & beans", "Mix with corn & sauce", "Stuff peppers & bake"],
  nutrition: { Calories: 260, Protein: "9g", Carbs: "45g", Fat: "6g" }
},
{
  title: "Zucchini Noodles with Pesto",
  category: "low-carb",
  img: "images/zoodles.jpg",
  ingredients: ["Zucchini", "Basil Pesto", "Cherry Tomatoes", "Olive Oil"],
  steps: ["Spiralize zucchini", "Toss with pesto", "Add cherry tomatoes"],
  nutrition: { Calories: 180, Protein: "5g", Carbs: "8g", Fat: "14g" }
},
{
  title: "Egg Omelette",
  category: "low-carb",
  img: "images/omelette.jpg",
  ingredients: ["Eggs", "Spinach", "Cheese", "Salt", "Pepper"],
  steps: ["Beat eggs", "Cook with spinach", "Add cheese & fold"],
  nutrition: { Calories: 250, Protein: "20g", Carbs: "3g", Fat: "18g" }
},
{
  title: "Cauliflower Fried Rice",
  category: "low-carb",
  img: "images/cauliflower.jpg",
  ingredients: ["Cauliflower Rice", "Egg", "Peas", "Carrots", "Soy Sauce"],
  steps: ["Cook cauliflower rice", "Add veggies & egg", "Season with soy sauce"],
  nutrition: { Calories: 190, Protein: "8g", Carbs: "10g", Fat: "12g" }
},
{
  title: "Salmon with Asparagus",
  category: "low-carb",
  img: "images/salmon.jpg",
  ingredients: ["Salmon Fillet", "Asparagus", "Lemon", "Olive Oil"],
  steps: ["Season salmon", "Bake with asparagus", "Drizzle with lemon & oil"],
  nutrition: { Calories: 320, Protein: "28g", Carbs: "5g", Fat: "20g" }
},
{
  title: "Beef Stir Fry",
  category: "low-carb",
  img: "images/beef.jpg",
  ingredients: ["Beef Strips", "Broccoli", "Bell Peppers", "Soy Sauce", "Garlic"],
  steps: ["Sear beef", "Add veggies & stir fry", "Mix in soy sauce & garlic"],
  nutrition: { Calories: 340, Protein: "32g", Carbs: "8g", Fat: "18g" }
},
{
  title: "Vegetable Pasta",
  category: "vegan",
  img: "images/pasta.jpg",
  ingredients: ["Pasta", "Zucchini", "Carrots", "Tomato Sauce", "Parmesan Cheese"],
  steps: ["Boil pasta", "Sauté veggies", "Mix with tomato sauce", "Top with parmesan"],
  nutrition: { Calories: 320, Protein: "12g", Carbs: "55g", Fat: "8g" }
}


];

const recipeContainer = document.getElementById("recipe-container");
if (recipeContainer) {
  function loadRecipes(filter = "all", search = "") {
    recipeContainer.innerHTML = "";
    recipeData
      .filter(r =>
        (filter === "all" || r.category === filter) &&
        r.title.toLowerCase().includes(search.toLowerCase())
      )
      .forEach(r => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.innerHTML = `<img src="${r.img}" alt="${r.title}" style="width:100%; border-radius:8px;">
                          <h3>${r.title}</h3>
                          <p>${r.category}</p>`;
        card.addEventListener("click", () => openRecipe(r));
        recipeContainer.appendChild(card);
      });
  }

  function openRecipe(recipe) {
    document.getElementById("recipe-title").textContent = recipe.title;
    document.getElementById("recipe-img").src = recipe.img;
    const ing = document.getElementById("recipe-ingredients");
    ing.innerHTML = recipe.ingredients.map(i => `<li>${i}</li>`).join("");
    const steps = document.getElementById("recipe-steps");
    steps.innerHTML = recipe.steps.map(s => `<li>${s}</li>`).join("");
    const table = document.getElementById("recipe-nutrition");
    table.innerHTML = Object.entries(recipe.nutrition)
      .map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`)
      .join("");
    document.getElementById("recipe-modal").style.display = "flex";
  }

  document.querySelector(".close-btn").addEventListener("click", () => {
    document.getElementById("recipe-modal").style.display = "none";
  });

  document.getElementById("search").addEventListener("input", (e) => {
    loadRecipes(document.getElementById("filter").value, e.target.value);
  });

  document.getElementById("filter").addEventListener("change", (e) => {
    loadRecipes(e.target.value, document.getElementById("search").value);
  });

  loadRecipes();
}


//calculator page
const calcForm = document.getElementById("calc-form");
if (calcForm) {
  calcForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const age = +document.getElementById("age").value;
    const gender = document.getElementById("gender").value;
    const height = +document.getElementById("height").value;
    const weight = +document.getElementById("weight").value;
    const activity = +document.getElementById("activity").value;

    let bmr =
      gender === "male"
        ? 10 * weight + 6.25 * height - 5 * age + 5
        : 10 * weight + 6.25 * height - 5 * age - 161;

    let tdee = bmr * activity;
    let carbs = (tdee * 0.5) / 4;
    let protein = (tdee * 0.2) / 4;
    let fat = (tdee * 0.3) / 9;

    document.getElementById("bmr").textContent = bmr.toFixed(0);
    document.getElementById("tdee").textContent = tdee.toFixed(0);
    document.getElementById("carbs").textContent = carbs.toFixed(0);
    document.getElementById("protein").textContent = protein.toFixed(0);
    document.getElementById("fat").textContent = fat.toFixed(0);
  });
}

//workout page
const workoutForm = document.getElementById("workout-form");
const workoutPlan = document.getElementById("workout-plan");

const exercises = {
  Arms: ["Push-ups", "Bicep Curls", "Tricep Dips"],
  Legs: ["Squats", "Lunges", "Calf Raises"],
  "Full Body": ["Burpees", "Mountain Climbers", "Jumping Jacks"]
};

if (workoutForm) {
  workoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const bodyPart = document.getElementById("body-part").value;
    const equipment = document.getElementById("equipment").value;
    const exList = exercises[bodyPart];

    workoutPlan.innerHTML = `<h3>${bodyPart} Workout (${equipment})</h3>
      <ul>${exList.map(e => `<li>${e}</li>`).join("")}</ul>`;
  });

  // Timer
  let countdown;
  const countdownEl = document.getElementById("countdown");
  const startBtn = document.getElementById("start-timer");
  const stopBtn = document.getElementById("stop-timer");

  if (startBtn) {
    startBtn.addEventListener("click", () => {
      let time = 30;
      clearInterval(countdown);
      countdown = setInterval(() => {
        countdownEl.textContent = `00:${time < 10 ? "0" : ""}${time}`;
        time--;
        if (time < 0) clearInterval(countdown);
      }, 1000);
    });
  }

  if (stopBtn) {
    stopBtn.addEventListener("click", () => clearInterval(countdown));
  }
}

// mindfulness page
document.addEventListener("DOMContentLoaded", () => {
  /* ---------------- Breathing Exercise ---------------- */
  const breathingCircle = document.getElementById("breathing-circle");

  if (breathingCircle) {
    let growing = true;
    setInterval(() => {
      if (growing) {
        breathingCircle.style.transform = "scale(1.5)";
        breathingCircle.style.transition = "transform 4s ease-in-out";
      } else {
        breathingCircle.style.transform = "scale(1)";
        breathingCircle.style.transition = "transform 4s ease-in-out";
      }
      growing = !growing;
    }, 4000);
  }

  /* ---------------- Meditation Timer ---------------- */
  const meditationDisplay = document.getElementById("meditation-time");
  const startMeditation = document.getElementById("start-meditation");
  const pauseMeditation = document.getElementById("pause-meditation");

  let meditationTimer;
  let timeLeft = 600; // 10 minutes in seconds
  let isRunning = false;

  function updateMeditationDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    meditationDisplay.textContent =
      `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  }

  if (startMeditation && pauseMeditation) {
    startMeditation.addEventListener("click", () => {
      if (!isRunning) {
        isRunning = true;
        meditationTimer = setInterval(() => {
          if (timeLeft > 0) {
            timeLeft--;
            updateMeditationDisplay();
          } else {
            clearInterval(meditationTimer);
            isRunning = false;
          }
        }, 1000);
      }
    });

    pauseMeditation.addEventListener("click", () => {
      clearInterval(meditationTimer);
      isRunning = false;
    });
  }

  /* ---------------- Ambient Sounds ---------------- */
  const playSoundBtn = document.getElementById("play-sound");
  const stopSoundBtn = document.getElementById("stop-sound");
  let audio;

  if (playSoundBtn && stopSoundBtn) {
    playSoundBtn.addEventListener("click", () => {
      if (!audio) {
        audio = new Audio("sounds/forest.mp3"); // put your mp3 in a /sounds folder
        audio.loop = true;
      }
      audio.play();
    });

    stopSoundBtn.addEventListener("click", () => {
      if (audio) audio.pause();
    });
  }
});


//contact page
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    if (!name || !email || !message) {
      alert("Please fill all fields!");
      return;
    }

    let feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];
    feedbacks.push({ name, email, message });
    localStorage.setItem("feedbacks", JSON.stringify(feedbacks));

    alert("Thank you for your feedback!");
    contactForm.reset();
  });
}

// FAQ accordion
const acc = document.getElementsByClassName("accordion");
for (let i = 0; i < acc.length; i++) {
  acc[i].addEventListener("click", function () {
    this.classList.toggle("active");
    const panel = this.nextElementSibling;
    panel.style.display = panel.style.display === "block" ? "none" : "block";
  });
}
