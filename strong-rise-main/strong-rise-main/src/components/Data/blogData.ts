// src/components/user/blogData.ts
import main from "../../assets/blog-main.jpg";
import diet from "../../assets/blog-diet.jpg";
import hiit from "../../assets/blog-hiit.jpg";
import home from "../../assets/blog-home.jpg";
import motivation from "../../assets/blog-motivation.jpg";

export const blogs = [
  {
    title: "5 Essential Exercises For Building Muscle",
    image: main,
    date: "August 14",
    category: "Strength Training",
    large: true,
  },
  {
    title: "The Ultimate Guide To A Balanced Diet",
    image: diet,
    category: "Nutrition",
  },
  {
    title: "The Benefits Of HIIT Training",
    image: hiit,
    category: "Cardio",
  },
  {
    title: "Home Workouts For Busy People",
    image: home,
    category: "Home Workouts",
  },
  {
    title: "How To Always Stay Motivated",
    image: motivation,
    category: "Motivation",
  },
];