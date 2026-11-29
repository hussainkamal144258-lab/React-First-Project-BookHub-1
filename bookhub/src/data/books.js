import cleanCodeImg from "../assets/clean_code_cover.png";
import atomicHabitsImg from "../assets/atomic_habits_cover.png";
import theMartianImg from "../assets/the_martian_cover.png";
import duneImg from "../assets/dune_cover.png";
import fiveAmClubImg from "../assets/the_5am_club_cover.png";

export const BOOKS_DATA = [
  {
    id: 1,
    title: "Clean Code",
    author: "Robert C. Martin",
    category: "Programming",
    rating: 4.8,
    reviews: 124,
    cover: cleanCodeImg,
  },
  {
    id: 2,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self Help",
    rating: 4.8,
    reviews: 98,
    cover: atomicHabitsImg,
  },
  {
    id: 3,
    title: "The Martian",
    author: "Andy Weir",
    category: "Science Fiction",
    rating: 4.7,
    reviews: 156,
    cover: theMartianImg,
  },
  {
    id: 4,
    title: "Dune",
    author: "Frank Herbert",
    category: "Fantasy",
    rating: 4.6,
    reviews: 210,
    cover: duneImg,
  },
  {
    id: 5,
    title: "The 5 AM Club",
    author: "Robin Sharma",
    category: "Productivity",
    rating: 4.5,
    reviews: 87,
    cover: fiveAmClubImg,
  },
];