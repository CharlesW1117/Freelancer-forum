/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;
 
function makeFreelancer() {
  const name = NAMES[Math.floor(Math.random() * NAMES.length)];
  const occupation = OCCUPATIONS[Math.floor(Math.random() * OCCUPATIONS.length)];
  const rate =
    Math.floor(Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min + 1)) +
    PRICE_RANGE.min;

  return { name, occupation, rate };
}

const freelancers = Array.from({ length: NUM_FREELANCERS }, () => makeFreelancer());

function getAverageRate() {
  let total = 0;
  for (const f of freelancers) {
    total += f.rate;
  }
  return Math.round(total / freelancers.length);
}

const averageRate = getAverageRate();

function FreelancerRow(freelancer) {
  const $tr = document.createElement("tr");

  const $name = document.createElement("td");
  $name.textContent = freelancer.name;

  const $occupation = document.createElement("td");
  $occupation.textContent = freelancer.occupation;

  const $rate = document.createElement("td");
  $rate.textContent = `$${freelancer.rate}`;

  $tr.append($name, $occupation, $rate);
  return $tr;
}

function FreelancerRows() {
  const $tbody = document.createElement("tbody");
  $tbody.id = "FreelancerRows";

  for (const f of freelancers) {
    $tbody.append(FreelancerRow(f));
  }

  return $tbody;
}

function AverageRate() {
  const $p = document.createElement("p");
  $p.textContent = `Average hourly rate: $${averageRate}`;
  return $p;
}

function render() {
  const $app = document.querySelector("#app");

  $app.innerHTML = `
    <h1>Freelancer Forum</h1>
    <div id="AverageRate"></div>

    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Occupation</th>
          <th>Rate</th>
        </tr>
      </thead>
      <tbody id="FreelancerRows"></tbody>
    </table>
  `;

  $app.querySelector("#AverageRate").replaceWith(AverageRate());
  $app.querySelector("#FreelancerRows").replaceWith(FreelancerRows());
}

render();
