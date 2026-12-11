
import { FiArrowRight, FiHeart } from "react-icons/fi";
import "./PopularFood.css";

const foodItems = [
  {
    id: 1,
    name: "Bhindi Masala",
    category: "Fresh Vegetable Dish",
    image:
      " https://www.jewelofasia.com.au/cdn/shop/files/bhindimasala2.jpg?v=1757473441&width=1100",
     
  },
  {
    id: 2,
    name: "Paneer Masala",
    category: "Delicious Indian Curry",
    image:
      "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 3,
    name: "Dal Tadka",
    category: "Traditional Indian Dal",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 4,
    name: "Veg Pulao",
    category: "Freshly Cooked Rice",
    image:
      "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 5,
    name: "Mix Veg",
    category: "Mixed Vegetable Curry",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 6,
    name: "Indian Thali",
    category: "Complete Indian Meal",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 7,
    name: "Fresh Chapati",
    category: "Soft Homemade Roti",
    image:
      "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 8,
    name: "Gavar Sabzi",
    category: "Traditional Vegetable Dish",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=85",
  },
];

const PopularFood = () => {
  return (
    <section className="popular-food-section" id="popular-food">

      {/* SECTION HEADING */}
      <div className="popular-food-heading">
        <div>
          <span className="popular-food-tag">
            OUR FOOD COLLECTION
          </span>

          <h2>
            Popular <span>Food Items</span>
          </h2>

          <p>
            Discover delicious everyday meals made to bring
            happiness to your dining table.
          </p>
        </div>

        <a href="#weekly-menu" className="popular-food-view-btn">
          View Weekly Menu <FiArrowRight />
        </a>
      </div>

      {/* FOOD CARDS */}
      <div className="popular-food-grid">
        {foodItems.map((food) => (
          <div className="popular-food-card" key={food.id}>

            {/* IMAGE */}
            <div className="popular-food-image">
              <img src={food.image} alt={food.name} />

              <span className="popular-food-veg">
                <span></span>
                VEG
              </span>

              <button
                className="popular-food-heart"
                aria-label={`Save ${food.name}`}
                type="button"
              >
                <FiHeart />
              </button>
            </div>

            {/* FOOD DETAILS */}
            <div className="popular-food-details">
              <h3>{food.name}</h3>

              <p>{food.category}</p>

              <div className="popular-food-bottom">
                <span className="popular-food-label">
                  <span></span>
                  Fresh Food
                </span>

                <span className="popular-food-arrow">
                  <FiArrowRight />
                </span>
              </div>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
};

export default PopularFood;
