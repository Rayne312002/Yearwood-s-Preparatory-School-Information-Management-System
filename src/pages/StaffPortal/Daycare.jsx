import React, { useState } from 'react';
import '../../styles/StaffNavbar.css';
import '../../styles/Global.css';
import BackToHome from '../../components/BackToHome';
<BackToHome />

const Daycare = () => {
  const [categories, setCategories] = useState(["Infant", "Toddler", "Preschool"]);
  const [newCategory, setNewCategory] = useState("");

  const addCategory = () => {
    if (newCategory.trim()) {
      setCategories([...categories, newCategory]);
      setNewCategory("");
    }
  };

  return (
    <div> 
    
      <h3>Daycare Categories</h3>
      <input
        type="text"
        value={newCategory}
        onChange={(e) => setNewCategory(e.target.value)}
        placeholder="Add new category"
      />
      <button onClick={addCategory}>Add</button>

      <ul>
        {categories.map((cat, idx) => (
          <li key={idx}>{cat}</li>
        ))}
      </ul>
    </div>
  );
};

export default Daycare;
