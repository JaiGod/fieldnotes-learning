const lessons = [
["Math","Equivalent fractions","See how different fractions can represent the same amount.","A fraction tells you how many equal parts you have. Multiplying or dividing its numerator and denominator by the same nonzero number changes the size and number of the parts while keeping the total amount equal.","Multiply both parts of 2/3 by 2 to get 4/6. Both fractions represent the same portion of a whole.","Which fraction is equivalent to 3/4?",["3/8","6/8","6/4"],1,"Multiplying the top and bottom by 2 gives 6/8."],
["Math","Solving one-step equations","Find an unknown by undoing an operation.","An equation says that both sides have equal value. To isolate a variable, undo the operation applied to it and perform that same step on both sides.","For x + 7 = 12, subtract 7 from both sides. This gives x = 5. Check by substituting 5 + 7 = 12.","What is x in 4x = 20?",["4","5","16"],1,"Divide both sides by 4 to get x = 5."],
["Math","Area of a triangle","Connect the triangle area formula to a rectangle.","A triangle has half the area of a rectangle with the same base and perpendicular height. Multiply base by height, then divide by 2. Use square units for the answer.","A triangle with a base of 8 cm and a height of 3 cm has area 8 × 3 ÷ 2 = 12 cm².","What is the area when the base is 6 cm and height is 4 cm?",["10 cm²","24 cm²","12 cm²"],2,"Multiply 6 by 4 and divide by 2 to get 12 cm²."],
["Science","States of matter","Compare solids, liquids, and gases using particles.","In a solid, particles vibrate around fixed positions. In a liquid, they stay close and move past one another. In a gas, they move freely and spread out to fill the available space.","Ice, liquid water, and water vapor contain the same kind of molecule. Their particles move and arrange differently.","Which state fills all the space in a closed container?",["Solid","Liquid","Gas"],2,"Gas particles spread out to fill the space available."],
["Science","Food chains","Follow the movement of energy through an ecosystem.","Producers such as plants use light energy to make sugars. Consumers get energy by eating other organisms. In a food chain, each arrow points from the food to the organism that eats it.","In grass → grasshopper → frog, the grasshopper gets energy from grass and the frog gets energy from the grasshopper.","Which is the producer in this chain?",["Grass","Grasshopper","Frog"],0,"Grass makes sugars using light energy."],
["Science","Forces and motion","Predict what happens when forces balance.","A force is a push or pull. When forces cancel, the net force is zero and the object's velocity stays the same. A nonzero net force changes its velocity.","If you pull right with 10 newtons and someone pulls left with 6 newtons, the net force is 4 newtons to the right.","What is the net force from two opposite 5-newton pulls?",["0 newtons","5 newtons","10 newtons"],0,"Equal pulls in opposite directions cancel."],
["English","Finding the main idea","Identify what a passage says about its topic.","The topic tells you what a text is about. The main idea tells you the most important point the author makes about that topic. Look for an idea that ties several details together.","If a passage explains that trees cool streets, provide shade, and reduce the need for air conditioning, its main idea is that trees help cool cities.","Which is a main idea for a paragraph about three ways bees help gardens?",["Bees","Bees support healthy gardens","One bee landed on a flower"],1,"That sentence states a point the supporting details can explain."],
["English","Using context clues","Work out an unfamiliar word from its surroundings.","Look for nearby definitions, examples, contrasts, or descriptions. Try a possible meaning in the original sentence and see if it fits.","In 'The trail was arid, with dry soil and scarcely a drop of water,' the description suggests that arid means very dry.","In 'Mina was reluctant, but she finally agreed,' what does reluctant mean?",["Unwilling","Excited","Late"],0,"'But she finally agreed' signals a contrast with her initial hesitation."],
["English","Writing a focused paragraph","Connect a topic sentence to supporting details.","Start with one clear claim or idea. Add details that explain, illustrate, or support it. A closing sentence can connect those details back to the point.","For 'Walking to school reduces traffic near the school,' a supporting detail could explain how each student who walks means one fewer car trip when they would otherwise be driven.","Which detail supports a paragraph about saving water?",["The sky turned pink.","Rainwater can water garden plants.","Many gardens have paths."],1,"Using collected rainwater can reduce the need for tap water."]
];
const subjects = ["All subjects","Math","Science","English"];
const search = document.querySelector("#search");
const grid = document.querySelector(".grid");
const filters = document.querySelector(".filters");
const dialog = document.querySelector("dialog");
let subject = subjects[0];
let completed = new Set();
try { completed = new Set(JSON.parse(localStorage.getItem("fieldnotes-completed") || "[]")); } catch {}
function render() {
  const term = search.value.trim().toLowerCase();
  const shown = lessons.filter(([area,title,summary]) => (subject === subjects[0] || area === subject) && [area,title,summary].join(" ").toLowerCase().includes(term));
  document.querySelector("#progress").textContent = completed.size + " / " + lessons.length + " completed";
  document.querySelector("#results").textContent = shown.length ? shown.length + (shown.length === 1 ? " lesson" : " lessons") : "No matching lessons. Try another search or subject.";
  for (const button of filters.children) button.setAttribute("aria-pressed", String(button.textContent === subject));
  grid.innerHTML = shown.map(([area,title,summary]) => '<article class="card"><span class="tag '+area.toLowerCase()+'">'+area+'</span><h3>'+title+'</h3><p>'+summary+'</p><button data-lesson="'+lessons.findIndex(item => item[1] === title)+'">'+(completed.has(title) ? "Review lesson" : "Open lesson")+'<span class="sr-only"> · '+title+'</span></button></article>').join("");
}
filters.innerHTML = subjects.map(area => '<button type="button">'+area+'</button>').join("");
filters.addEventListener("click", event => {
  if (!event.target.matches("button")) return;
  subject = event.target.textContent;
  render();
});
search.addEventListener("input", render);
let activeLesson;
let opener;
grid.addEventListener("click", event => {
  const button = event.target.closest("[data-lesson]");
  if (!button) return;
  opener = Number(button.dataset.lesson);
  activeLesson = lessons[opener];
  const [area,title,summary,body,example,question,choices] = activeLesson;
  document.querySelector("#lesson").innerHTML = '<span class="tag '+area.toLowerCase()+'">'+area+'</span><h2 id="lesson-title">'+title+'</h2><p>'+summary+'</p><p class="lesson-text">'+body+'</p><div class="example"><h3>Worked example</h3><p>'+example+'</p></div><h3>Quick check</h3><p>'+question+'</p><div class="choices">'+choices.map((choice,index) => '<button data-answer="'+index+'">'+choice+'</button>').join("")+'</div><p id="feedback" role="status"></p>';
  dialog.showModal();
});
dialog.addEventListener("click", event => {
  const button = event.target.closest("[data-answer]");
  if (!button) return;
  const correct = Number(button.dataset.answer) === activeLesson[7];
  document.querySelector("#feedback").textContent = correct ? "Correct! " + activeLesson[8] : "Try again. Revisit the worked example if you need a hint.";
  if (correct) {
    completed.add(activeLesson[1]);
    try { localStorage.setItem("fieldnotes-completed", JSON.stringify([...completed])); } catch {}
    render();
  }
});
dialog.addEventListener("close", () => grid.querySelector('[data-lesson="'+opener+'"]')?.focus());
render();

