"use strict";

// GitHub project sites have the form https://OWNER.github.io/REPOSITORY/.
// Serving the workspace locally uses the links to dist in index.html.
const pages = location.hostname.match(/^([a-z0-9-]+)\.github\.io$/i);
const repository = location.pathname.split("/").filter(Boolean)[0];

if (pages && repository && /^[a-z0-9_.-]+$/i.test(repository)) {
  const release = new URL(
    `https://github.com/${pages[1]}/${repository}/releases/download/v1.0.0/`
  );

  for (const id of ["installer-link", "checksum-link"]) {
    const link = document.getElementById(id);
    const filename = link.getAttribute("href").split("/").pop();
    link.href = new URL(filename, release).href;
  }
}
