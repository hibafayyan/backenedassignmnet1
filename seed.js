
import "dotenv/config";
import connectDb from "./config/config/db.js";

const seedData = async () => {
    try {
        const db = await connectDb();

        const posts = [
            {
                id: 1,
                title: "My First Post",
                body: "This is my first sample post.",
                userId: 1,
                tags: ["coding", "learning"],
                reactions: { likes: 10, dislikes: 2 },
                views: 120
            },
            {
                id: 2,
                title: "Learning Node.js",
                body: "Node.js is used for backend development.",
                userId: 2,
                tags: ["nodejs", "backend"],
                reactions: { likes: 15, dislikes: 1 },
                views: 200
            },
            {
                id: 3,
                title: "Learning MongoDB",
                body: "MongoDB is a NoSQL database.",
                userId: 3,
                tags: ["mongodb", "database"],
                reactions: { likes: 20, dislikes: 3 },
                views: 300
            }
        ];

        const products = [
            {
                id: 1,
                title: "Essence Mascara",
                description: "Volumizing mascara for beautiful lashes.",
                category: "beauty",
                price: 9.99,
                rating: 4.5,
                stock: 50,
                brand: "Essence",
                thumbnail: "https://dummyjson.com/image/300"
            },
            {
                id: 2,
                title: "Eyeshadow Palette",
                description: "A colorful eyeshadow palette.",
                category: "beauty",
                price: 19.99,
                rating: 4.2,
                stock: 30,
                brand: "Glamour",
                thumbnail: "https://dummyjson.com/image/300"
            },
            {
                id: 3,
                title: "Powder Canister",
                description: "Compact powder for daily use.",
                category: "beauty",
                price: 14.99,
                rating: 4.7,
                stock: 25,
                brand: "Beauty",
                thumbnail: "https://dummyjson.com/image/300"
            }
        ];

        const users = [
            {
                id: 1,
                firstName: "Emily",
                lastName: "Johnson",
                age: 28,
                email: "emily@example.com",
                phone: "123-456-7890",
                username: "emilyj"
            },
            {
                id: 2,
                firstName: "Michael",
                lastName: "Williams",
                age: 35,
                email: "michael@example.com",
                phone: "123-456-7891",
                username: "michaelw"
            },
            {
                id: 3,
                firstName: "Sophia",
                lastName: "Brown",
                age: 24,
                email: "sophia@example.com",
                phone: "123-456-7892",
                username: "sophiab"
            }
        ];

        const recipes = [
            {
                id: 1,
                name: "Classic Margherita Pizza",
                ingredients: [
                    "Pizza dough",
                    "Tomato sauce",
                    "Mozzarella cheese",
                    "Fresh basil"
                ],
                instructions: [
                    "Prepare the pizza dough.",
                    "Spread tomato sauce.",
                    "Add mozzarella cheese.",
                    "Bake until golden."
                ],
                prepTimeMinutes: 20,
                cookTimeMinutes: 15,
                servings: 2,
                difficulty: "Easy",
                cuisine: "Italian",
                caloriesPerServing: 250,
                rating: 4.8
            },
            {
                id: 2,
                name: "Chicken Biryani",
                ingredients: [
                    "Chicken",
                    "Rice",
                    "Onion",
                    "Tomato",
                    "Biryani spices"
                ],
                instructions: [
                    "Cook the chicken with spices.",
                    "Prepare the rice.",
                    "Layer rice and chicken.",
                    "Cook together until done."
                ],
                prepTimeMinutes: 30,
                cookTimeMinutes: 40,
                servings: 4,
                difficulty: "Medium",
                cuisine: "Pakistani",
                caloriesPerServing: 450,
                rating: 4.9
            },
            {
                id: 3,
                name: "Chocolate Cake",
                ingredients: [
                    "Flour",
                    "Sugar",
                    "Cocoa powder",
                    "Eggs",
                    "Milk"
                ],
                instructions: [
                    "Mix dry ingredients.",
                    "Add eggs and milk.",
                    "Pour into a baking pan.",
                    "Bake until ready."
                ],
                prepTimeMinutes: 15,
                cookTimeMinutes: 35,
                servings: 6,
                difficulty: "Easy",
                cuisine: "Dessert",
                caloriesPerServing: 320,
                rating: 4.6
            }
        ];

        const collections = [
            { name: "posts", data: posts },
            { name: "products", data: products },
            { name: "users", data: users },
            { name: "recipes", data: recipes }
        ];

        for (const item of collections) {
            await db.collection(item.name).deleteMany({});
            await db.collection(item.name).insertMany(item.data);

            console.log(`${item.name} inserted successfully!`);
        }

        console.log("All sample data inserted successfully!");

        process.exit(0);

    } catch (error) {
        console.log("Seeding Error:", error);
        process.exit(1);
    }
};

seedData();