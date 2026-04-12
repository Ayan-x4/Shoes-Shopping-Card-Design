<h1 align="center">🚀 Product Card UI Component</h1>

<div align="center">

<p><b>🔥 Modern • Reusable • Scalable React Component</b></p>
<p>💎 Designed for eCommerce & Professional UI Systems</p>

<img width="1772" height="861" alt="Image" src="https://github.com/user-attachments/assets/5f6d6454-cd06-445e-8c18-4dd5fe9387ad" />

</div>

<hr/>

<h2>🧠 Overview</h2>

<p>
A powerful and reusable <b>Product Card Component</b> built using React.
This component is designed to display product details in a clean, modern, and scalable format.
</p>

<p>
It supports multiple images, pricing structure, and interactive UI elements—making it ideal for real-world applications like eCommerce platforms.
</p>

<hr/>

<h2>✨ Features</h2>

<ul>
  <li>🧩 Reusable React Component</li>
  <li>🖼️ Main Image + Thumbnail Gallery</li>
  <li>🏷️ Product Name & Category</li>
  <li>💰 Price with Discount UI</li>
  <li>🛒 Buy Now Button</li>
  <li>⚡ Lightweight & Fast</li>
  <li>🎯 Clean Component Structure</li>
  <li>🔁 Dynamic Data via Props</li>
</ul>

<hr/>

<h2>🧱 Component Architecture</h2>

<pre>
Card Component
│
├── card1 (Main Image)
├── card2 (Thumbnail Images)
├── card3 (Product Info)
│     ├── Product Name
│     └── Category Button
├── card4 (Pricing Section)
│     ├── Current Price
│     ├── Old Price (Strikethrough)
│     └── Buy Button
</pre>

<hr/>

<h2>📦 Props Interface</h2>

<pre><code>
&lt;Card
  Pimage="main-image-url"
  tb="thumb1"
  tb1="thumb2"
  tb2="thumb3"
  tb3="thumb4"
  tb4="thumb5"
  productname="Product Name"
  productcategory="Category"
  Pprice="999"
  olprice="1499"
/&gt;
</code></pre>

<hr/>

<h2>🧾 Code Example</h2>

<pre><code>
import Card from "./Card";

function App() {
  return (
    &lt;Card
      Pimage="https://via.placeholder.com/300"
      tb="https://via.placeholder.com/50"
      tb1="https://via.placeholder.com/50"
      tb2="https://via.placeholder.com/50"
      tb3="https://via.placeholder.com/50"
      tb4="https://via.placeholder.com/50"
      productname="Premium Headphones"
      productcategory="Electronics"
      Pprice="999"
      olprice="1499"
    /&gt;
  );
}
</code></pre>

<hr/>

<h2>💡 Pricing UI Logic</h2>

<pre><code>
&lt;h4&gt;
  ₹{props.Pprice}
  &lt;span style="text-decoration: line-through;"&gt;
    ₹{props.olprice}
  &lt;/span&gt;
&lt;/h4&gt;
</code></pre>

<hr/>

<h2>🎨 Styling Notes</h2>

<ul>
  <li>Structured class naming (card1, card2, etc.)</li>
  <li>Easily customizable with Tailwind CSS or custom CSS</li>
  <li>Supports responsive upgrades</li>
</ul>

<hr/>

<h2>📁 Project Structure</h2>

<pre>
project-root/
│
├── src/
│   ├── components/
│   │   └── Card.jsx
│   ├── App.jsx
│   └── index.css
│
├── assets/
│   └── preview.gif
│
└── README.md
</pre>

<hr/>

<h2>🚀 Installation</h2>

<pre><code>
git clone https://github.com/your-username/your-repo.git
cd your-repo
npm install
npm run dev
</code></pre>

<hr/>

<h2>🔮 Future Enhancements</h2>

<ul>
  <li>🔄 Image Hover Preview</li>
  <li>❤️ Wishlist Button</li>
  <li>⭐ Ratings & Reviews</li>
  <li>🎥 Hover Video Preview</li>
  <li>📱 Fully Responsive Design</li>
  <li>⚡ Tailwind + Animations</li>
  <li>🧠 State Management Integration</li>
</ul>

<hr/>

<h2>🧑‍💻 Author</h2>

<p><b>mdloq</b></p>

<p>Passionate Developer | Building Modern UI | लगातार सीख रहा हूँ 🚀</p>

<hr/>

<h2>🌟 Support</h2>

<ul>
  <li>⭐ Star the repository</li>
  <li>🍴 Fork it</li>
  <li>🚀 Share it</li>
</ul>

<hr/>

<h2>⚡ Tagline</h2>

<p><b>“Simple Components. Powerful UI. Infinite Possibilities.”</b></p>
