# JS Unit Testing Practice (Mocha & Chai)

This project is a simple practice on **JavaScript unit testing** using **Mocha** and **Chai**.
It covers basic testing concepts like assertions, error handling, object comparison, and working with classes.

---

## 📦 Setup

Install dependencies:

```bash
npm install
```

Run tests:

```bash
npm test
```

---

## 🧪 What’s Covered

### 1. capitalizeText

* Convert string to uppercase
* Throw error if input is not string
* Ensure only one parameter is passed

---

### 2. createArray

* Create array from number input
  Example: `3 → [0,1,2]`
* Test array type, length, and values
* Includes async test (5 sec delay)
* Uses different assertion styles:

  * expect
  * assert
  * should

---

### 3. Object Equality

* Compare objects using:

  * shallow equality
  * deep equality

---

### 4. CheckPositivity

* Returns:

  * `true` if number > 0
  * `false` otherwise
* Tested with positive, negative, and zero

---

### 5. MathUtils

* `sum` → instance method
* `sub` → static method
* Validates:

  * correct number of params
  * correct data types

---

### 6. Mult

* Multiply number by 2
* Throws error if input ≤ 0
* Ensures result is always positive

---

### 7. Nested Object

* Test deep/nested structure:

```js
{ a: { b: [{ x: 1 }] } }
```

---

## 🔁 Test Hooks Used

* `before`
* `after`
* `beforeEach`
* `afterEach`

Used to understand test lifecycle.

---

## 🧠 Notes

* Arrow functions don’t have `arguments`
* Use `deep.equal` for object comparison
* Always test:

  * valid input
  * invalid input
  * edge cases

---

## 🚀 Goal

The main goal of this project is to practice writing and understanding unit tests, not just making them pass.

---
