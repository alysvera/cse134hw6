/* homework 6 - get to know me and explore project concepts */

class RandomFacts extends HTMLElement {
  constructor() {
      super();

      // facts about me
      this.facts = [
          {
              fact: "I am a Cognitive Science student minoring in Computer Science at UC San Diego.",
              details: "Studying cognitive science has allowed me to explore how people think, learn, and interact with the world around them. Through my computer science minor, I have also developed programming and problem-solving skills that allow me to apply these concepts to technology. I am especially interested in the connection between human behavior and technology, including how software and digital interfaces can be designed to be more intuitive, accessible, and efficient. In the future, I hope to combine both fields to develop technology that not only functions well but also considers the needs and experiences of the people using it."
          },
          {
              fact: "My hobbies include playing tennis, video games, and finding a good matcha.",
              details: "I've been playing tennis since I was young, and it has always been one of my favorite ways to stay active. I also enjoy playing video games, especially Minecraft and The Sims, because I love the creativity they allow. Another hobby of mine is exploring different cafes and trying their matcha. Some of my favorite matcha spots in San Diego are Hinar and Labora."
          },
          {
              fact: "I currently work at Sephora.",
              details: "Working in retail has helped me develop communication and problem-solving skills. I hope to combine these skills with my background in cognitive science and computer science to work on technology that improves how people interact with products and services."
          }
      ];

      this.currentFact = 0;

      // concepts related to my projects
      this.concepts = [
          {
              topic: "Exploratory data analysis",
              link: "https://www.geeksforgeeks.org/data-analysis/quick-guide-to-exploratory-data-analysis-using-jupyter-notebook/"
          },
          {
              topic: "Huffman coding",
              link: "https://www.geeksforgeeks.org/dsa/huffman-coding-greedy-algo-3/"
          },
          {
              topic: "Computer graphics",
              link: "https://www.geeksforgeeks.org/computer-graphics/introduction-to-computer-graphics/"
          }
      ];
  }

  // watch for the details attribute
  static get observedAttributes() {
      return ["details"];
  }

  connectedCallback() {
      // stop the component from being created twice
      if (this.factText) {
          return;
      }

      // create the heading
      const heading = document.createElement("h3");
      heading.textContent = "Get to Know Me!";

      // show the current personal fact
      this.factText = document.createElement("p");
      this.factText.textContent = this.facts[this.currentFact].fact;

      // show the details when the button is clicked
      this.detailsText = document.createElement("p");
      this.detailsText.textContent = this.facts[this.currentFact].details;
      this.detailsText.hidden = !this.hasAttribute("details");

      // create the next button
      const nextButton = document.createElement("button");
      nextButton.type = "button";
      nextButton.textContent = "Next";

      // create the status for personal facts
      this.status = document.createElement("p");
      this.status.setAttribute("role", "status");
      this.status.textContent = "Fact 1 of " + this.facts.length;

      // go to the next personal fact
      nextButton.addEventListener("click", () => {
          this.currentFact++;

          if (this.currentFact >= this.facts.length) {
              this.currentFact = 0;
          }

          this.factText.textContent = this.facts[this.currentFact].fact;
          this.detailsText.textContent = this.facts[this.currentFact].details;
          this.status.textContent =
              "Fact " + (this.currentFact + 1) + " of " + this.facts.length;
      });

      // create a heading for the api section
      const apiHeading = document.createElement("h3");
      apiHeading.textContent = "Explore Concepts Behind My Projects";

      const introduction = document.createElement("p");
      introduction.textContent =
          "Learn more about the concepts and techniques used in my projects.";

      // create a dropdown for the concepts
      const conceptLabel = document.createElement("label");
      conceptLabel.textContent = "Choose a concept: ";
      conceptLabel.htmlFor = "concept-select";

      const conceptSelect = document.createElement("select");
      conceptSelect.id = "concept-select";

      for (const concept of this.concepts) {
          const option = document.createElement("option");
          option.value = concept.topic;
          option.textContent = concept.topic;
          conceptSelect.appendChild(option);
      }

      // create a paragraph for the api information
      this.apiFact = document.createElement("p");
      this.apiFact.textContent =
          "Select a concept and click Learn More.";

      // create a paragraph for additional information
      this.apiDetails = document.createElement("p");
      this.apiDetails.hidden = !this.hasAttribute("details");

      // create the link to additional resources
      const resourceLink = document.createElement("a");
      resourceLink.textContent = "Read more on GeeksforGeeks";
      resourceLink.target = "_blank";
      resourceLink.rel = "noopener";
      resourceLink.hidden = true;

      // create the api button
      const apiButton = document.createElement("button");
      apiButton.type = "button";
      apiButton.textContent = "Learn More";

      // create a status for api requests
      this.apiStatus = document.createElement("p");
      this.apiStatus.setAttribute("role", "status");

      // reset the information when a new topic is selected
      conceptSelect.addEventListener("change", () => {
          this.apiFact.textContent =
              "Click Learn More to explore this concept.";
          this.apiDetails.textContent = "";
          this.apiStatus.textContent = "";
          resourceLink.hidden = true;
      });

      // get information about the selected concept
      apiButton.addEventListener("click", async () => {
          this.apiStatus.textContent = "Loading information...";
          apiButton.disabled = true;
          conceptSelect.disabled = true;

          try {
              const selectedConcept =
                  this.concepts[conceptSelect.selectedIndex];

              // request information from wikipedia
              const response = await fetch(
                  "https://en.wikipedia.org/w/api.php" +
                  "?action=query&prop=extracts&exintro=1" +
                  "&explaintext=1&redirects=1&format=json" +
                  "&formatversion=2&origin=*&titles=" +
                  encodeURIComponent(selectedConcept.topic)
              );

              // check if the request worked
              if (!response.ok) {
                  throw new Error("HTTP status " + response.status);
              }

              // turn the response into json
              const data = await response.json();

              const page = data.query?.pages?.[0];

              // make sure the api returned information
              if (!page || typeof page.extract !== "string" ||
                  page.extract.trim() === "") {
                  throw new Error("Invalid information received.");
              }

              // separate the introduction from the extra details
              const paragraphs = page.extract.trim().split(/\n+/);

              this.apiFact.textContent = paragraphs[0];

              this.apiDetails.textContent =
                  paragraphs.slice(1).join("\n\n");

              // show the additional resource
              resourceLink.href = selectedConcept.link;
              resourceLink.hidden = false;

              this.apiStatus.textContent =
                  "Information loaded from Wikipedia!";

          } catch (error) {
              // show an error if something goes wrong
              this.apiStatus.textContent =
                  "Could not load information. Please try again.";

              console.error("Error loading information:", error);

          } finally {
              // allow the visitor to try again
              apiButton.disabled = false;
              conceptSelect.disabled = false;
          }
      });

      // add the personal facts section
      this.appendChild(heading);
      this.appendChild(this.factText);
      this.appendChild(this.detailsText);
      this.appendChild(nextButton);
      this.appendChild(this.status);

      // add the api section
      this.appendChild(apiHeading);
      this.appendChild(introduction);
      this.appendChild(conceptLabel);
      this.appendChild(conceptSelect);
      this.appendChild(apiButton);
      this.appendChild(this.apiFact);
      this.appendChild(this.apiDetails);
      this.appendChild(resourceLink);
      this.appendChild(this.apiStatus);
  }

  // show or hide the additional details
  attributeChangedCallback() {
      if (this.detailsText) {
          this.detailsText.hidden = !this.hasAttribute("details");
      }

      if (this.apiDetails) {
          this.apiDetails.hidden = !this.hasAttribute("details");
      }
  }
}

// register the web component
customElements.define("random-facts", RandomFacts);


/* save the show details preference */

const factsComponent = document.querySelector("random-facts");
const detailsButton = document.querySelector("#toggle-details");

if (factsComponent && detailsButton) {

  // update the details and button text
  function updateDetails(showDetails) {
      if (showDetails) {
          factsComponent.setAttribute("details", "");
          detailsButton.textContent = "Hide Details";
      } else {
          factsComponent.removeAttribute("details");
          detailsButton.textContent = "Show Details";
      }

      detailsButton.setAttribute("aria-expanded", String(showDetails));
  }

  // hidden details is the default
  let savedDetails = "hidden";

  // try to read the saved preference
  try {
      const storedValue = localStorage.getItem("hw5-facts-details");

      if (storedValue === "shown" || storedValue === "hidden") {
          savedDetails = storedValue;
      }
  } catch (error) {
      console.error("Could not read saved details:", error);
  }

  // restore the saved preference
  updateDetails(savedDetails === "shown");

  // save the preference when clicked
  detailsButton.addEventListener("click", () => {
      const showDetails = !factsComponent.hasAttribute("details");

      // update the page first
      updateDetails(showDetails);

      // try to save the preference
      try {
          if (showDetails) {
              localStorage.setItem("hw5-facts-details", "shown");
          } else {
              localStorage.setItem("hw5-facts-details", "hidden");
          }
      } catch (error) {
          console.error("Could not save details preference:", error);
      }
  });
}