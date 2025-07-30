import { config } from "dotenv";
import User from "../models/user.model.js";
import {connectDB} from "../lib/db.js"


config();

const seedUsers = [
  // Female Users
  {
    email: "emma.thompson@example.com",
    fullname: "Emma Thompson",
    password: "123456",
    profilePic: {
      url: "https://randomuser.me/api/portraits/women/1.jpg",
      publicId: "women1"
    }
  },
  {
    email: "olivia.miller@example.com",
    fullname: "Olivia Miller",
    password: "123456",
    profilePic: {
      url: "https://randomuser.me/api/portraits/women/2.jpg",
      publicId: "women2"
    }
  },
  {
    email: "sophia.davis@example.com",
    fullname: "Sophia Davis",
    password: "123456",
    profilePic: {
      url: "https://randomuser.me/api/portraits/women/3.jpg",
      publicId: "women3"
    }
  },
  {
    email: "ava.wilson@example.com",
    fullname: "Ava Wilson",
    password: "123456",
    profilePic: {
      url: "https://randomuser.me/api/portraits/women/4.jpg",
      publicId: "women4"
    }
  },
  {
    email: "isabella.brown@example.com",
    fullname: "Isabella Brown",
    password: "123456",
    profilePic: {
      url: "https://randomuser.me/api/portraits/women/5.jpg",
      publicId: "women5"
    }
  },
  {
    email: "mia.johnson@example.com",
    fullname: "Mia Johnson",
    password: "123456",
    profilePic: {
      url: "https://randomuser.me/api/portraits/women/6.jpg",
      publicId: "women6"
    }
  },
  {
    email: "charlotte.williams@example.com",
    fullname: "Charlotte Williams",
    password: "123456",
    profilePic: {
      url: "https://randomuser.me/api/portraits/women/7.jpg",
      publicId: "women7"
    }
  },
  {
    email: "amelia.garcia@example.com",
    fullname: "Amelia Garcia",
    password: "123456",
    profilePic: {
      url: "https://randomuser.me/api/portraits/women/8.jpg",
      publicId: "women8"
    }
  },
  {
    email: "harper.rodriguez@example.com",
    fullname: "Harper Rodriguez",
    password: "123456",
    profilePic: {
      url: "https://randomuser.me/api/portraits/women/9.jpg",
      publicId: "women9"
    }
  },
  {
    email: "evelyn.martinez@example.com",
    fullname: "Evelyn Martinez",
    password: "123456",
    profilePic: {
      url: "https://randomuser.me/api/portraits/women/10.jpg",
      publicId: "women10"
    }
  },
  {
    email: "abigail.hernandez@example.com",
    fullname: "Abigail Hernandez",
    password: "123456",
    profilePic: {
      url: "https://randomuser.me/api/portraits/women/11.jpg",
      publicId: "women11"
    }
  },
  {
    email: "emily.lopez@example.com",
    fullname: "Emily Lopez",
    password: "123456",
    profilePic: {
      url: "https://randomuser.me/api/portraits/women/12.jpg",
      publicId: "women12"
    }
  },
  {
    email: "elizabeth.gonzalez@example.com",
    fullname: "Elizabeth Gonzalez",
    password: "123456",
    profilePic: {
      url: "https://randomuser.me/api/portraits/women/13.jpg",
      publicId: "women13"
    }
  },
  {
    email: "scarlett.wilson@example.com",
    fullname: "Scarlett Wilson",
    password: "123456",
    profilePic: {
      url: "https://randomuser.me/api/portraits/women/14.jpg",
      publicId: "women14"
    }
  },
  {
    email: "victoria.anderson@example.com",
    fullname: "Victoria Anderson",
    password: "123456",
    profilePic: {
      url: "https://randomuser.me/api/portraits/women/15.jpg",
      publicId: "women15"
    }
  },

  // Male Users
  {
    email: "james.anderson@example.com",
    fullname: "James Anderson",
    password: "123456",
    profilePic: {
      url: "https://randomuser.me/api/portraits/men/1.jpg",
      publicId: "men1"
    }
  },
  {
    email: "william.clark@example.com",
    fullname: "William Clark",
    password: "123456",
    profilePic: {
      url: "https://randomuser.me/api/portraits/men/2.jpg",
      publicId: "men2"
    }
  },
  {
    email: "benjamin.taylor@example.com",
    fullname: "Benjamin Taylor",
    password: "123456",
    profilePic: {
      url: "https://randomuser.me/api/portraits/men/3.jpg",
      publicId: "men3"
    }
  },
  {
    email: "lucas.moore@example.com",
    fullname: "Lucas Moore",
    password: "123456",
    profilePic: {
      url: "https://randomuser.me/api/portraits/men/4.jpg",
      publicId: "men4"
    }
  },
  {
    email: "henry.jackson@example.com",
    fullname: "Henry Jackson",
    password: "123456",
    profilePic: {
      url: "https://randomuser.me/api/portraits/men/5.jpg",
      publicId: "men5"
    }
  },
  {
    email: "alexander.martin@example.com",
    fullname: "Alexander Martin",
    password: "123456",
    profilePic: {
      url: "https://randomuser.me/api/portraits/men/6.jpg",
      publicId: "men6"
    }
  },
  {
    email: "daniel.rodriguez@example.com",
    fullname: "Daniel Rodriguez",
    password: "123456",
    profilePic: {
      url: "https://randomuser.me/api/portraits/men/7.jpg",
      publicId: "men7"
    }
  },
  {
    email: "michael.lee@example.com",
    fullname: "Michael Lee",
    password: "123456",
    profilePic: {
      url: "https://randomuser.me/api/portraits/men/8.jpg",
      publicId: "men8"
    }
  },
  {
    email: "ethan.white@example.com",
    fullname: "Ethan White",
    password: "123456",
    profilePic: {
      url: "https://randomuser.me/api/portraits/men/9.jpg",
      publicId: "men9"
    }
  },
  {
    email: "jacob.harris@example.com",
    fullname: "Jacob Harris",
    password: "123456",
    profilePic: {
      url: "https://randomuser.me/api/portraits/men/10.jpg",
      publicId: "men10"
    }
  },
  {
    email: "logan.young@example.com",
    fullname: "Logan Young",
    password: "123456",
    profilePic: {
      url: "https://randomuser.me/api/portraits/men/11.jpg",
      publicId: "men11"
    }
  },
  {
    email: "jack.allen@example.com",
    fullname: "Jack Allen",
    password: "123456",
    profilePic: {
      url: "https://randomuser.me/api/portraits/men/12.jpg",
      publicId: "men12"
    }
  },
  {
    email: "noah.king@example.com",
    fullname: "Noah King",
    password: "123456",
    profilePic: {
      url: "https://randomuser.me/api/portraits/men/13.jpg",
      publicId: "men13"
    }
  },
  {
    email: "samuel.wright@example.com",
    fullname: "Samuel Wright",
    password: "123456",
    profilePic: {
      url: "https://randomuser.me/api/portraits/men/14.jpg",
      publicId: "men14"
    }
  },
  {
    email: "dylan.scott@example.com",
    fullname: "Dylan Scott",
    password: "123456",
    profilePic: {
      url: "https://randomuser.me/api/portraits/men/15.jpg",
      publicId: "men15"
    }
  }
];

const seedDatabase = async () => {
  try {
    await connectDB();

    await User.insertMany(seedUsers);
    console.log("Database seeded successfully");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

// Call the function
seedDatabase();