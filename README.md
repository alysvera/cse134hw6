# CSE 134B - Homework 6

Alyssa Rivera

## Portfolio Capstone

For my final homework, I used Eleventy to bring together my portfolio from the previous homework assignments. I created shared layouts, generated individual project pages, and updated my Web Component to be more relevant to my portfolio.

## Build and Preview

Node.js version: 26.13.1

Install dependencies:

```
npm ci
```

Build the website:

```
npx @11ty/eleventy
```

Preview the website:

```
npx @11ty/eleventy --serve
```

Local website: http://localhost:8080/

Generated output folder: `_site/`

## Part 1 - Static Site Generator

I moved my Home, About, Projects, and Contact pages into Eleventy. All pages share `_includes/layout.njk` and `_includes/footer.njk`.

### Rebuild Check

Changing the footer in `_includes/footer.njk` and rebuilding
updates the footer across all four pages.

- https://cse-134b-hw6.netlify.app/
- https://cse-134b-hw6.netlify.app/about/
- https://cse-134b-hw6.netlify.app/projects/
- https://cse-134b-hw6.netlify.app/contact/

## Part 2 - Project Collection

I stored my project information in `_data/projects.json`. The `projects.njk` file generates the project listings, and `project-detail.njk` generates individual project pages.

### Rebuild Check

Adding a new project to `_data/projects.json` and rebuilding
updates the project listings and generates a new detail page.

- https://cse-134b-hw6.netlify.app/projects/
- https://cse-134b-hw6.netlify.app/projects/ray-tracer/

## Part 3 - Web Component

I updated `random-facts.js` to retrieve information about concepts related to my projects using the Wikipedia API. I also included GeeksforGeeks tutorials for additional information and kept my original personal facts. The component handles loading, errors, and retrying requests. The Show Details preference is saved using `localStorage`.

## Portfolio Walkthrough

### 1. Visitor Task and Design Decisions

My portfolio is intended for potential employers and people interested in my work. Visitors can navigate from my homepage to my Projects page to explore my projects. I placed my Web Component on the Projects page so visitors can learn more about the concepts used in my work. Eleventy generates the HTML using my Nunjucks templates, shared layout, and JSON data. The interactive features and API requests are handled in the browser through `random-facts.js`.

### 2. Testing and Failure Recovery

When the API request succeeds, the component displays information about the selected concept and a link to a GeeksforGeeks tutorial. The catch block in `random-facts.js` handles errors, and the finally block allows visitors to retry. With JavaScript disabled, the static pages remain accessible, and the `noscript` section in `projects.njk` provides links to the tutorials.

### 3. Option B - Fetch and Error Handling

A 404 response does not automatically cause `fetch()` to throw an error because the server still returned a response. I check `response.ok` in `random-facts.js` and manually throw an error if the response is unsuccessful. The catch block then displays an error message and the finally block allows the visitor to retry.

### 4. Option A - API Unavailability

If the API became frequently unavailable, I would update `random-facts.js` to save successful responses and their retrieval dates using `localStorage`. If a request fails, the component could display previously saved information with a message explaining that it may be outdated. If no saved information exists, it could still provide the GeeksforGeeks link. The downside is that saved information may become outdated. I would test this by blocking and restoring the API connection.

### 5. AI Code Review

![AI Code Review Part 1](airesponse1.png)

![AI Code Review Part 2](airesponse2.png)

![AI Code Review Part 3](airesponse3.png)

The AI pointed out that my comments and naming conventions make my code easier to maintain. It suggested using Nunjucks variables for the character limits in contact.njk instead of repeating the same values in the instructions and input attributes. I agree with this suggestion because it would allow me to change the character limits in one place and avoid inconsistencies. However, I would also need to check form.js to see if the limits are repeated there. Before making this change I would test the form validation, character counter, and submission to make sure everything still works correctly.