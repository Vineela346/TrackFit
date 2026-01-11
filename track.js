// Selectors for the Submit Button and Table Body
const submitButton = document.getElementById('submit-btn');
const previousDataTable = document.querySelector('#previous-data tbody');

// Array to Store User Data Temporarily (can be replaced with a backend solution)
const userData = [];

// Event Listener for the Submit Button
submitButton.addEventListener('click', () => {
  // Collecting Form Data
  const height = document.getElementById('height').value;
  const weight = document.getElementById('weight').value;
  const gender = document.getElementById('gender').value;
  const age = document.getElementById('age').value;
  const bp = document.getElementById('bp').value;
  const steps = document.getElementById('steps').value;
  const heartRate = document.getElementById('heart-rate').value;
  const glucose = document.getElementById('glucose').value;
  const calories = document.getElementById('calories').value;
  const workout = document.getElementById('workout').value;
  const time = document.getElementById('time').value;
  const goal = document.getElementById('goal').value;

  // Validation to Ensure All Fields Are Filled
  if (!height || !weight || !gender || !age || !bp || !steps || !heartRate || !glucose || !calories || !workout || !time || !goal) {
    alert('Please fill out all fields before submitting.');
    return;
  }

  // Creating a Date for Submission
  const date = new Date().toLocaleDateString();

  // Object to Store the Collected Data
  const data = {
    date,
    height,
    weight,
    gender,
    age,
    bp,
    steps,
    heartRate,
    glucose,
    calories,
    workout,
    time,
    goal,
  };

  // Add Data to the Array
  userData.push(data);

  // Dynamically Insert the Data into the Table
  const row = document.createElement('tr');
  row.innerHTML = `
    <td>${data.date}</td>
    <td>${data.height} cm</td>
    <td>${data.weight} kg</td>
    <td>${data.gender}</td>
    <td>${data.age} years</td>
    <td>${data.bp}</td>
    <td>${data.steps}</td>
    <td>${data.heartRate} bpm</td>
    <td>${data.glucose} mg/dL</td>
    <td>${data.calories} kcal</td>
    <td>${data.workout}</td>
    <td>${data.time} min</td>
    <td>${data.goal}</td>
  `;
  previousDataTable.appendChild(row);

  // Clear the Form After Submission
  document.getElementById('track-form').reset();
});


// Declare variable for storing user data
let summaryData = null; // Prevent redeclaration

// Handle Submit Button Click
submitButton.addEventListener('click', () => {
  // Collect Form Data
  const height = document.getElementById('height').value;
  const weight = document.getElementById('weight').value;
  const gender = document.getElementById('gender').value;
  const age = document.getElementById('age').value;
  const bp = document.getElementById('bp').value;
  const steps = document.getElementById('steps').value;
  const heartRate = document.getElementById('heart-rate').value;
  const glucose = document.getElementById('glucose').value;
  const calories = document.getElementById('calories').value;
  const workout = document.getElementById('workout').value;
  const time = document.getElementById('time').value;
  const goal = document.getElementById('goal').value;

  // Validation
  if (!height || !weight || !gender || !age || !bp || !steps || !heartRate || !glucose || !calories || !workout || !time || !goal) {
    alert('Please fill out all fields before submitting.');
    return; // Stop execution if validation fails
  }

  // Store Data in an Object
  summaryData = {
    height,
    weight,
    gender,
    age,
    bp,
    steps,
    heartRate,
    glucose,
    calories,
    workout,
    time,
    goal,
  };

  // Save Data to localStorage
  localStorage.setItem('summaryData', JSON.stringify(summaryData));

  // Redirect to the Analysis Page
  window.location.href = 'detailed_analysis.html';
});
