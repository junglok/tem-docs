// Search uses Zensical's built-in search. The old hook that redirected the Material search box
// (.md-search__input) to the Read the Docs search addon was removed: Zensical has no such input.


  // Use CustomEvent to generate the version selector
  document.addEventListener(
          "readthedocs-addons-data-ready",
          function (event) {
            const config = event.detail.data();
            const versioning = `
  <div class="md-version">
    <button class="md-version__current" aria-label="Select version">
      ${config.versions.current.slug}
    </button>
  
    <ul class="md-version__list">
    ${ config.versions.active.map(
      (version) => `
      <li class="md-version__item">
        <a href="${ version.urls.documentation }" class="md-version__link">
          ${ version.slug }
        </a>
              </li>`).join("\n")}
    </ul>
  </div>`;
  
            const topic = document.querySelector(".md-header__topic");
            if (topic) topic.insertAdjacentHTML("beforeend", versioning);
   });