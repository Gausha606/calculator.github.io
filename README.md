# 🧮 Modern Neumorphic Calculator

**[🌐 Check Website](https://www.google.com/search?q=https://gausha606.github.io/calculator.github.io/)**

## Ek high-precision mathematical engine jo "Dual-State Display" aur "State Machine Logic" ka use karta hai. Isme error-handling aur floating-point precision ko prioritize kiya gaya hai.

## 🚀 Key Engineering Features

- **Dual-State Display:** User ko current input aur previous operation dono ek saath dikhte hain (Context-Aware UI).
- **Input Guard Logic:** `isNaN` aur `includes('.')` ka use karke invalid sequences (jaise `5.5.5` ya `Cannot divide by 05`) ko block kiya gaya hai.
- **Floating Point Precision:** `Math.round` logic ka use karke JavaScript ke standard `0.1 + 0.2` rounding errors ko fix kiya gaya hai (4 decimal places tak).
- **Tactile Neumorphic Design:** CSS shadows (`inset` aur `outset`) ka use karke ek realistic 3D interface banaya gaya hai jo responsive transitions support karta hai.

## 🛠️ Tech Stack

| Technology     | Use Case                                          |
| -------------- | ------------------------------------------------- |
| **HTML5**      | Grid-based layout aur Semantic structure.         |
| **CSS3**       | Neumorphism, Glassmorphism aur Layout-span logic. |
| **JavaScript** | Event Delegation, Switch-case calculation engine. |

## 🧠 Logical Highlights

1. **Safety First:** Division by zero hone par auto-resize logic aur error message display.
2. **Auto-Reset:** Error state ke baad naya number dabate hi screen auto-clear ho jati hai.
3. **Smart Operators:** User calculation ke beech mein bina display reset kiye operator badal sakta hai.

---

## 📦 Installation & Setup

Project ko local machine par chalane ke liye niche diye gaye steps follow karein:

Repository Clone karein:

```Bash
git clone https://github.com/Gausha606/calculator.github.io.git
```

Project Folder mein jayein:

```Bash
cd calculator
```

Run karein:
`index.html` file ko browser mein open karein (Preferably using Live Server).

---

## 📁 Project Structure

```text
├── index.html          # Structure with Grid & Dataset attributes
├── style.css           # Neumorphic themes & Hover animations
└── script.js           # Calculation engine & State management

```

## 📸 Interface Preview
![Calculator UI](assets/image.png)