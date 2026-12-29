"use strict";
const menu = document.querySelector(".nav-toggle");
const nav = document.querySelector("#navigation");
if (menu && nav) {
  const closeMenu = () => {
    nav.classList.remove("is-open");
    menu.setAttribute("aria-expanded", "false");
  };
  menu.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    menu.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      const wasOpen = nav.classList.contains("is-open");
      closeMenu();
      if (wasOpen) menu.focus();
    }
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 800) closeMenu();
  });
}

// Both examples were observed during the local HelpFellow smoke tests.
// This is a recorded, offline demonstration, not a live LLM connection.
const examples = {
  benefits: {
    question: "How can a beneficiary apply for benefits?",
    status: "Evidence-grounded answer",
    list: [
      "Fill in the sample claim form.",
      "Attach a fictional policy identifier and supporting event records.",
      "Submit the packet to the example claims team.",
      "The claims team will then review the submitted materials and may request clarification."
    ],
    source: "Page 2 · Chunk p2-0"
  },
  missing: {
    question: "What is the critical illness benefit amount?",
    status: "Insufficient information",
    answer: "The provided policy states that no coverage amount for critical illness is specified.",
    source: "Page 1 · Chunk p1-0"
  }
};
const buttons = document.querySelectorAll(".example-button");
function showExample(key) {
  const example = examples[key];
  if (!example) return;
  document.querySelector("#demo-question").textContent = example.question;
  document.querySelector("#demo-status").textContent = example.status;
  document.querySelector("#demo-source").textContent = example.source;
  const answer = document.querySelector("#demo-answer");
  answer.replaceChildren();
  if (example.list) {
    const list = document.createElement("ol");
    example.list.forEach(text => {
      const item = document.createElement("li");
      item.textContent = text;
      list.appendChild(item);
    });
    answer.appendChild(list);
  } else {
    const paragraph = document.createElement("p");
    paragraph.textContent = example.answer;
    answer.appendChild(paragraph);
  }
  buttons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.example === key)));
}
buttons.forEach(button => button.addEventListener("click", () => showExample(button.dataset.example)));
