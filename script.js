// 🌐 Load saved theme on startup
window.onload = () => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
  }
};

// ✅ Toggle light/dark mode
function toggleTheme() {
  document.body.classList.toggle('dark-mode');
  console.log("Toggle clicked"); // <-- DEBUG: This should show in Console
}


// ✅ Part 1: Age category with validation
function checkAge() {
  const input = document.getElementById('ageInput');
  const result = document.getElementById('ageResult');
  const age = parseInt(input.value);

  if (isNaN(age) || age < 0) {
    result.textContent = "Please enter a valid age.";
    return;
  }

  let category = '';
  if (age < 13) {
    category = 'Child';
  } else if (age <= 19) {
    category = 'Teenager';
  } else {
    category = 'Adult';
  }

  result.textContent = `You are a(n) ${category}.`;
}

// ✅ Part 2: Addition with input checks
function calculateTotal(a, b) {
  return a + b;
}

function showTotal() {
  const num1 = parseFloat(document.getElementById('num1').value);
  const num2 = parseFloat(document.getElementById('num2').value);
  const result = document.getElementById('sumResult');

  if (isNaN(num1) || isNaN(num2)) {
    result.textContent = "Please enter valid numbers.";
    return;
  }

  const total = calculateTotal(num1, num2);
  result.textContent = `Total: ${total}`;
}

// ✅ Part 3: Loop through fruit list
function listFruits() {
  const fruits = ['Apple', 'Mango', 'Banana', 'Orange'];
  const fruitList = document.getElementById('fruitList');
  fruitList.innerHTML = '';

  fruits.forEach(fruit => {
    const li = document.createElement('li');
    li.textContent = fruit;
    fruitList.appendChild(li);
  });
}
