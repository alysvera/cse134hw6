module.exports = function(eleventyConfig) {
  eleventyConfig.addPassthroughCopy("styles.css");
  eleventyConfig.addPassthroughCopy("theme.js");
  eleventyConfig.addPassthroughCopy("form.js");
  eleventyConfig.addPassthroughCopy("random-facts.js");
  eleventyConfig.addPassthroughCopy("videos");

  eleventyConfig.ignores.add("README.md");
};