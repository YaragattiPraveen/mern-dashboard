import { FiFilm, FiHome, FiShoppingCart } from "react-icons/fi";
import type { FieldConfig } from "../Typescript/TypescriptTypes";
import { FaBus, FaUtensils } from "react-icons/fa";

export const loginFields: FieldConfig[] = [
  {
    label: "Email",
    name: "email",
    type: "email",
    validation: { required: "Email is required" },
  },
  {
    label: "Password",
    name: "password",
    type: "password",
    validation: { required: "Password is required" },
  },
];

export const registerFields: FieldConfig[] = [
  {
    label: "Name",
    name: "name",
    type: "text",
    validation: { required: "Name is required" },
  },
  {
    label: "Email",
    name: "email",
    type: "email",
    validation: { required: "Email is required" },
  },
  {
    label: "Password",
    name: "password",
    type: "password",
    validation: { required: "Password is required" },
  },
  {
    label: "Profile Image",
    name: "profileImg",
    type: "file",
    validation: { required: "Profile image is required" },
  },
];

export const today = [
  {
    icon: <FiShoppingCart size={20} />,
    color: "bg-sky-500/10 text-sky-600",
    title: "Grocery",
    note: "Belanja di pasar",
    time: "5:12 pm",
    amount: -326_800,
  },
  {
    icon: <FaBus size={20} />,
    color: "bg-fuchsia-500/10 text-fuchsia-600",
    title: "Transportation",
    note: "Naik bus umum",
    time: "5:12 pm",
    amount: -15_000,
  },
  {
    icon: <FiHome size={20} />,
    color: "bg-amber-500/10 text-amber-600",
    title: "Housing",
    note: "Bayar Listrik",
    time: "5:12 pm",
    amount: -185_750,
  },
];

export const previous = [
  {
    icon: <FaUtensils size={20} />,
    color: "bg-rose-500/10 text-rose-600",
    title: "Food and Drink",
    note: "Makan Steak",
    time: "5:12 pm",
    amount: -156_000,
  },
  {
    icon: <FiFilm size={20} />,
    color: "bg-emerald-500/10 text-emerald-600",
    title: "Entertainment",
    note: "Nonton Bioskop",
    time: "5:12 pm",
    amount: -35_200,
  },
];

export const categories = [
  { name: "Food and Drinks", amount: 872_400, percent: 72 },
  { name: "Shopping", amount: 1_378_200, percent: 86 },
  { name: "Housing", amount: 928_500, percent: 60 },
  { name: "Transportation", amount: 420_700, percent: 40 },
  { name: "Vehicle", amount: 520_000, percent: 48 },
];
