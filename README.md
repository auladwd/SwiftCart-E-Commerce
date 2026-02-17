# SwiftCart E-Commerce Website

A fully functional e-commerce website built using the Fake Store API.

## Features

- ✅ Responsive Design (Mobile, Tablet, Desktop)
- ✅ Dynamic Product Loading from API
- ✅ Category Filtering
- ✅ Product Details Modal
- ✅ Shopping Cart with LocalStorage
- ✅ Cart Count Badge
- ✅ Add/Remove from Cart
- ✅ Total Price Calculation
- ✅ Loading Spinner
- ✅ Active Category State
- ✅ Top Rated Products Section
- ✅ Newsletter Subscription
- ✅ Hero Banner

## Technologies Used

- HTML5
- CSS3 (Vanilla CSS)
- JavaScript (Vanilla JS)
- Fake Store API

## API Endpoints Used

- All Products: `https://fakestoreapi.com/products`
- Categories: `https://fakestoreapi.com/products/categories`
- Products by Category: `https://fakestoreapi.com/products/category/{category}`
- Single Product: `https://fakestoreapi.com/products/{id}`

---

#### 1) What is the difference between `null` and `undefined`?

`undefined` এবং `null` দুটোই JavaScript এ "কোনো মান নেই" বোঝায়, কিন্তু তাদের
ব্যবহার আলাদা।

**undefined:** যখন কোনো ভেরিয়েবল ডিক্লেয়ার করা হয় কিন্তু তাতে কোনো মান assign
করা হয় না, তখন সেটার মান `undefined` হয়। এটা JavaScript নিজে থেকে সেট করে।

**null:** এটা একটা intentional মান যা প্রোগ্রামার নিজে সেট করে যখন বোঝাতে চায়
যে এই ভেরিয়েবলে কোনো object বা মান নেই। এটা একটা deliberate assignment।

#### 2) What is the use of the `map()` function in JavaScript? How is it different from `forEach()`?

**map() ফাংশন:** এটা একটা array এর প্রতিটা element এর উপর একটা function চালায়
এবং একটা নতুন array রিটার্ন করে। Original array পরিবর্তন হয় না।

**forEach() ফাংশন:** এটাও array এর প্রতিটা element এর উপর একটা function চালায়,
কিন্তু কিছু রিটার্ন করে না (undefined রিটার্ন করে)। এটা শুধু কোনো কাজ করার জন্য
ব্যবহার হয়।

**পার্থক্য:**

- `map()` একটা নতুন array রিটার্ন করে, `forEach()` কিছু রিটার্ন করে না
- `map()` ব্যবহার করা হয় যখন array transform করতে হয়
- `forEach()` ব্যবহার করা হয় যখন শুধু কোনো operation করতে হয়

#### 3) What is the difference between `==` and `===`?

**== (Loose Equality):** এটা শুধু value চেক করে, type চেক করে না। প্রয়োজনে type
conversion করে তারপর তুলনা করে।

**=== (Strict Equality):** এটা value এবং type দুটোই চেক করে। কোনো type
conversion করে না।

#### 4) What is the significance of `async`/`await` in fetching API data?

`async`/`await` হলো asynchronous code লেখার একটা সহজ এবং পরিষ্কার উপায়। এটা
Promise এর উপর ভিত্তি করে কাজ করে।

**async:** একটা function এর আগে `async` লিখলে সেই function সবসময় একটা Promise
রিটার্ন করে।

**await:** এটা শুধু `async` function এর ভিতরে ব্যবহার করা যায়। এটা Promise
resolve হওয়া পর্যন্ত অপেক্ষা করে।

**গুরুত্ব:**

1. **পড়তে সহজ:** Code synchronous এর মতো দেখায়, বুঝতে সহজ
2. **Error handling সহজ:** try-catch ব্যবহার করা যায়
3. **Callback hell এড়ানো যায়:** নেস্টেড callback এর জটিলতা থেকে মুক্তি

#### 5) Explain the concept of Scope in JavaScript (Global, Function, Block).

**Scope** মানে হলো কোন ভেরিয়েবল কোথায় কোথায় accessible বা ব্যবহার করা যাবে।

**Global Scope:** যে ভেরিয়েবল কোনো function বা block এর বাইরে ডিক্লেয়ার করা
হয়, সেটা global scope এ থাকে। এটা কোড এর যেকোনো জায়গা থেকে access করা যায়।

**Block Scope:** `let` এবং `const` দিয়ে ডিক্লেয়ার করা ভেরিয়েবল block scope এ
থাকে। Block মানে curly braces `{}` এর ভিতর (যেমন if, for, while)।
