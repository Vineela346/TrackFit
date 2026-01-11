document.addEventListener("DOMContentLoaded", function () {
    const data = localStorage.getItem("healthData");
    if (data) {
      const parsedData = JSON.parse(data);
  
      // Populate Summary Boxes
      document.getElementById("height-box").textContent = `${parsedData.height} cm`;
      document.getElementById("weight-box").textContent = `${parsedData.weight} kg`;
      document.getElementById("bp-box").textContent = parsedData.bp;
      document.getElementById("steps-box").textContent = `${parsedData.steps} steps`;
      document.getElementById("heart-rate-box").textContent = `${parsedData.heartRate} bpm`;
  
      // BMI and Body Fat Analysis
      const bmi = calculateBMI(parsedData.weight, parsedData.height);
      const bodyFat = calculateBodyFat(parsedData.weight, parsedData.height, parsedData.age, parsedData.gender);
  
      document.getElementById("bmi-box").textContent = `BMI: ${bmi}`;
      document.getElementById("body-fat-box").textContent = `Body Fat: ${bodyFat}%`;
  
      // Goal Analysis
      document.getElementById("goal-analysis-text").textContent = `Your goal: ${parsedData.goal}`;
      document.getElementById("motivation-line").textContent = "You're closer to your goal with every step. Keep it up!";
  
      // Render Weekly Charts
      renderCharts();
    } else {
      alert("No data found. Please go back and submit your health data.");
    }
  });
  
  // Function to Calculate BMI
  function calculateBMI(weight, height) {
    return (weight / ((height / 100) ** 2)).toFixed(1); // Formula: weight(kg)/height(m)^2
  }
  
  // Function to Calculate Body Fat
  function calculateBodyFat(weight, height, age, gender) {
    const bmi = calculateBMI(weight, height); // Use BMI in calculation
    if (gender === "Male") {
      return (1.2 * bmi + 0.23 * age - 16.2).toFixed(1);
    } else {
      return (1.2 * bmi + 0.23 * age - 5.4).toFixed(1);
    }
  }
  
  // Function to Render Weekly Charts
  function renderCharts() {
    // Step Count Chart
    new Chart(document.getElementById("step-chart"), {
      type: "line",
      data: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        datasets: [
          {
            label: "Steps",
            data: [5000, 7000, 8000, 7500, 8500, 10000, 9500],
            backgroundColor: "rgba(239, 71, 111, 0.2)",
            borderColor: "#EF476F",
            borderWidth: 2,
            fill: true,
          },
        ],
      },
    });
  
    // Glucose Levels Chart
    new Chart(document.getElementById("glucose-chart"), {
      type: "bar",
      data: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        datasets: [
          {
            label: "Glucose Levels (mg/dL)",
            data: [90, 95, 100, 88, 92, 97, 93],
            backgroundColor: "#F0567D",
          },
        ],
      },
    });
  
    // Body Fat Chart
    new Chart(document.getElementById("body-fat-chart"), {
      type: "line",
      data: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        datasets: [
          {
            label: "Body Fat (%)",
            data: [20, 19.8, 19.6, 19.5, 19.3, 19.2, 19.0],
            backgroundColor: "rgba(110, 110, 114, 0.2)",
            borderColor: "#6E6E72",
            borderWidth: 2,
          },
        ],
      },
    });
  }  