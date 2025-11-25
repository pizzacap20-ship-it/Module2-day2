import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function MenuItem({ name, price, nutritionalInfo }) {
  return (
    <>
      <p>
        <strong>{name}</strong> | {price}
        <NutritionalInfo nutritionalInfo={nutritionalInfo} />
      </p>
    </>
  );
};

function Category({ title, foods}) {
  return (
    <>
      <div>
        <h2>{title}</h2>
        {foods}
      </div>
    </>
  );
};

const friedChicken = (
  <>
    <MenuItem
      name={"2pc Fried Chicken Set"}
      price={"RM 10.00"}
      nutritionalInfo={{ calories: 540, protein: 31, carbs: 35, fat: 29}}
    />
    <MenuItem
      name={"6 piece Nugget"}
      price={"RM 6.00"}
      nutritionalInfo={{ calories: 270, protein: 13, carbs: 16, fat: 16}}
    />
  </>
);

const desserts = (
  <>
    <MenuItem
      name={"Cinnamon Ice Cream"}
      price={"RM 12.00"}
      nutritionalInfo={{ calories: 300, protein: 6, carbs: 60, fat: 20}}
    />
    <MenuItem
      name={"Matcha Ice Cream"}
      price={"RM 13.00"}
      nutritionalInfo={{ calories: 300, protein: 5, carbs: 33, fat: 22}}
    />
  </>
);

function NutritionalInfo({ nutritionalInfo }) {
  return (
    <div>
      <p>Calories: {nutritionalInfo?.calories} kcal</p>
      <p>Protein: {nutritionalInfo?.protein} g</p>
      <p>Carbs: {nutritionalInfo?.carbs} g</p>
      <p>Fat: {nutritionalInfo?.fat} g</p>
    </div>
  );
};

function App() {
  return (
    <>
      <h1>Wymen Fried Chicken</h1>
      <Category title={"Fried Chicken"} foods={friedChicken} />
      <Category title={"Desserts"} foods={desserts} />
    </>
  );
};

export default App
