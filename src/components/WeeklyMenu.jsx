
import { useState } from "react";
import { FiSun, FiMoon, FiArrowRight } from "react-icons/fi";
import "./WeeklyMenu.css";

const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

// Common food items for every day and both meals
const commonItems = [
  {
    name: "Fresh Chapati",
    description: "Soft and freshly made chapatis",
    price: "₹20",
    image:
      "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=700&q=85",
  },
  {
    name: "Steamed Rice",
    description: "Freshly cooked steamed rice",
    price: "₹40",
    image:
      "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=700&q=85",
  },
  {
    name: "Fresh Dahi",
    description: "Cool and creamy homemade curd",
    price: "₹30",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=700&q=85",
  },
];

// Two additional dishes for every day
const specialItems = {
  Lunch: {
    Monday: [
      {
        name: "Bhindi Masala",
        description: "Fresh okra cooked with Indian spices",
        price: "₹80",
        image:
          "https://www.jewelofasia.com.au/cdn/shop/files/bhindimasala2.jpg?v=1757473441&width=1100",
      },
      {
        name: "Gavar Sabzi",
        description: "Homestyle cluster beans vegetable",
        price: "₹70",
        image:
          "https://www.ohmyveg.co.uk/wp-content/uploads/2024/09/Gavar-Bhaji-2.jpg",
      },
    ],

    Tuesday: [
      {
        name: "Paneer Masala",
        description: "Paneer cooked in rich Indian gravy",
        price: "₹100",
        image:
          "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=700&q=85",
      },
      {
        name: "Dal Tadka",
        description: "Yellow dal with flavourful tadka",
        price: "₹70",
        image:
          "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=700&q=85",
      },
    ],

    Wednesday: [
      {
        name: "Aloo Gobi",
        description: "Potato and cauliflower masala",
        price: "₹80",
        image:
          "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700&q=85",
      },
      {
        name: "Mix Veg",
        description: "Seasonal vegetables cooked together",
        price: "₹90",
        image:
          "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700&q=85",
      },
    ],

    Thursday: [
      {
        name: "Chole Masala",
        description: "Spicy chickpea curry",
        price: "₹90",
        image:
          "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=700&q=85",
      },
      {
        name: "Cabbage Sabzi",
        description: "Fresh cabbage cooked with spices",
        price: "₹70",
        image:
          "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=700&q=85",
      },
    ],

    Friday: [
      {
        name: "Veg Pulao",
        description: "Aromatic rice with fresh vegetables",
        price: "₹100",
        image:
          "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=700&q=85",
      },
      {
        name: "Kadhi",
        description: "Traditional homemade kadhi",
        price: "₹70",
        image:
          "https://images.unsplash.com/photo-1547592180-85f173990554?w=700&q=85",
      },
    ],

    Saturday: [
      {
        name: "Paneer Bhurji",
        description: "Scrambled paneer with Indian spices",
        price: "₹100",
        image:
          "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=700&q=85",
      },
      {
        name: "Jeera Aloo",
        description: "Potatoes tossed with cumin",
        price: "₹70",
        image:
          "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700&q=85",
      },
    ],

    Sunday: [
      {
        name: "Special Veg Thali",
        description: "A delicious Sunday special meal",
        price: "₹150",
        image:
          "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=700&q=85",
      },
      {
        name: "Dal Fry",
        description: "Traditional dal with Indian spices",
        price: "₹80",
        image:
          "https://images.unsplash.com/photo-1547592180-85f173990554?w=700&q=85",
      },
    ],
  },

  Dinner: {
    Monday: [
      {
        name: "Bhindi Masala",
        description: "Fresh okra cooked with Indian spices",
        price: "₹80",
        image:
          "https://www.jewelofasia.com.au/cdn/shop/files/bhindimasala2.jpg?v=1757473441&width=1100",
      },
      {
        name: "Gavar Sabzi",
        description: "Homestyle cluster beans vegetable",
        price: "₹70",
        image:
          "https://www.ohmyveg.co.uk/wp-content/uploads/2024/09/Gavar-Bhaji-2.jpg",
      },
    ],

    Tuesday: [
      {
        name: "Baingan Bharta",
        description: "Roasted brinjal with Indian spices",
        price: "₹80",
        image:
          "https://images.unsplash.com/photo-1547592180-85f173990554?w=700&q=85",
      },
      {
        name: "Dal Khichdi",
        description: "Comforting homemade dal khichdi",
        price: "₹90",
        image:
          "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=700&q=85",
      },
    ],

    Wednesday: [
      {
        name: "Paneer Butter Masala",
        description: "Paneer in creamy tomato gravy",
        price: "₹120",
        image:
          "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=700&q=85",
      },
      {
        name: "Green Peas Masala",
        description: "Fresh peas in delicious gravy",
        price: "₹80",
        image:
          "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700&q=85",
      },
    ],

    Thursday: [
      {
        name: "Veg Kolhapuri",
        description: "Spicy mixed vegetable curry",
        price: "₹100",
        image:
          "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=700&q=85",
      },
      {
        name: "Dal Palak",
        description: "Healthy spinach and lentil curry",
        price: "₹80",
        image:
          "https://images.unsplash.com/photo-1547592180-85f173990554?w=700&q=85",
      },
    ],

    Friday: [
      {
        name: "Veg Biryani",
        description: "Flavourful vegetable biryani",
        price: "₹110",
        image:
          "https://images.unsplash.com/photo-1563379091339-03246963d51a?w=700&q=85",
      },
      {
        name: "Raita",
        description: "Refreshing curd and vegetable raita",
        price: "₹50",
        image:
          "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=700&q=85",
      },
    ],

    Saturday: [
      {
        name: "Matar Paneer",
        description: "Paneer and peas in rich gravy",
        price: "₹110",
        image:
          "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=700&q=85",
      },
      {
        name: "Aloo Methi",
        description: "Potato cooked with fresh fenugreek",
        price: "₹80",
        image:
          "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700&q=85",
      },
    ],

    Sunday: [
      {
        name: "Special Veg Curry",
        description: "A delicious Sunday dinner special",
        price: "₹110",
        image:
          "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=700&q=85",
      },
      {
        name: "Masala Papad",
        description: "Crispy papad with fresh toppings",
        price: "₹40",
        image:
          "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700&q=85",
      },
    ],
  },
};

const WeeklyMenu = () => {
  const [mealType, setMealType] = useState("Lunch");
  const [selectedDay, setSelectedDay] = useState("Monday");

  const foodItems = [
    ...commonItems,
    ...specialItems[mealType][selectedDay],
  ];

  return (
    <section className="weekly-menu-section" id="weekly-menu">
      <div className="weekly-menu-container">

        {/* Section Heading */}
        <div className="menu-heading">
          <span className="menu-eyebrow">
            FRESH FOOD, EVERY DAY
          </span>

          <h2>
            Explore Our <span>Weekly Menu</span>
          </h2>

          <p>
            Discover delicious homemade meals prepared fresh
            for every day of your week.
          </p>
        </div>

        {/* Lunch and Dinner Selector */}
        <div className="meal-selector">
          <button
            className={`meal-option ${
              mealType === "Lunch" ? "selected" : ""
            }`}
            onClick={() => setMealType("Lunch")}
          >
            <FiSun />
            <span>Lunch</span>
            <small>Afternoon</small>
          </button>

          <button
            className={`meal-option ${
              mealType === "Dinner" ? "selected" : ""
            }`}
            onClick={() => setMealType("Dinner")}
          >
            <FiMoon />
            <span>Dinner</span>
            <small>Night</small>
          </button>
        </div>

        {/* Day Selector */}
        <div className="day-selector-heading">
          <h3>Select Your Day</h3>
          <span>{mealType} Menu</span>
        </div>

        <div className="day-selector">
          {days.map((day) => (
            <button
              key={day}
              className={`day-option ${
                selectedDay === day ? "active" : ""
              }`}
              onClick={() => setSelectedDay(day)}
            >
              {day}
            </button>
          ))}
        </div>

        {/* Food Menu Heading */}
        <div className="food-menu-heading">
          <div>
            <span className="food-menu-label">
              {mealType} SPECIAL
            </span>

            <h3>{selectedDay}'s Menu</h3>
          </div>

          <span className="food-count">
            {foodItems.length} Items
          </span>
        </div>

        {/* Food Cards */}
        <div className="food-grid">
          {foodItems.map((food, index) => (
            <article
              className="food-card"
              key={`${mealType}-${selectedDay}-${index}`}
            >
              <div className="food-image">
                <img
                  src={food.image}
                  alt={food.name}
                  loading="lazy"
                />

                <span className="food-tag">
                  Freshly Prepared
                </span>
              </div>

              <div className="food-card-content">
                <h4>{food.name}</h4>
                <p>{food.description}</p>

                <div className="food-card-bottom">
                  <strong>{food.price}</strong>

                  <button
                    type="button"
                    className="food-view-btn"
                    aria-label={`View ${food.name}`}
                  >
                    <FiArrowRight />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WeeklyMenu;
