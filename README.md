# E-Commerce System

## Overview

An e-commerce system built with **TypeScript**,**Html**,**Css** and **Javascript** that fetches product data from an API and creates instances of a `Product` class Also Added Feature Display Products Using User Interface.

## Features:

- Fetches products from [DummyJSON API](https://dummyjson.com/products)
- Converts API data into **Product class instances**
- Displays product details using class methods
- Handles errors gracefully using custom error classes
- Calculates tax 
-Calculate Discount
- Use Html and Css to display data fetched from API in a User Interface.

## Clone the repository:
git clone https://github.com/hasnasalah/e-commerce-system
npm init -y
npm install typescript @types/node --save-dev
npx tsc --init
 npx tsc
 node dist/index.js

 ## Reflection Questions:

 ### How you implemented TypeScript features and OOP principles.
   I created a Product class with properties like id, title, price, category, and discountPercentage.
  Also Methods like displayDetails(), getPriceWithDiscount(), and getFinalPrice() demonstrate encapsulation, letting each product instance handle its own behavior.
 I used TypeScript types for function parameters, return types, and arrays to ensure type safety when processing API data.
 ### The challenges you encountered and how you overcame them.
* Fetching API data initially returned HTML instead of JSON, causing errors.
  Solution: Corrected the API endpoint to https://dummyjson.com/products and verified it returned valid JSON.
* Node requires .js extensions for imports after TypeScript compilation.
   Solution: Updated all import paths to include .js and configured tsconfig.json with "isolatedModules": false,
 ### How you handled asynchronous operations and error management.
 Used async/await to fetch product data cleanly from the API without nested .then() callbacks.
 Implemented custom error classes:
   * NetworkError for failed HTTP requests
   * DataError for issues parsing or processing API data
Wrapped API calls in try/catch in main.ts as well as in apiService.ts to prevent any unexpected errors and log meaningful error messages.
