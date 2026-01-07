function filterPlans() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const plans = document.querySelectorAll(".plan-card");

  plans.forEach(plan => {
    const type = plan.getAttribute("data-type");
    if (type.toLowerCase().includes(input)) {
      plan.style.display = "block";
    } else {
      plan.style.display = "none";
    }
  });
}

function filterPlans() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const plans = document.querySelectorAll(".plan-card");

  plans.forEach(plan => {
    const type = plan.getAttribute("data-type");
    if (type.toLowerCase().includes(input)) {
      plan.style.display = "block";
    } else {
      plan.style.display = "none";
    }
  });
}