"use strict";

const isWorkspacePreview = /^(127\.0\.0\.1|localhost)$/.test(location.hostname)
  || location.protocol === "file:";

if (isWorkspacePreview) {
  for (const link of document.querySelectorAll("[data-release-file]")) {
    const filename = new URL(link.href).pathname.split("/").pop();
    link.href = `../dist/${filename}`;
    link.download = filename;
  }
}

const share = document.getElementById("share-button");
const shareStatus = document.getElementById("share-status");
const siteUrl = document.querySelector('link[rel="canonical"]').href;

if (navigator.share || navigator.clipboard?.writeText) {
  share.hidden = false;
  share.addEventListener("click", async () => {
    shareStatus.textContent = "";
    try {
      if (navigator.share) {
        await navigator.share({ title: "文栈办公", url: siteUrl });
      } else {
        await navigator.clipboard.writeText(siteUrl);
        shareStatus.textContent = "官网链接已复制";
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        shareStatus.textContent = "分享失败，可复制浏览器地址";
      }
    }
  });
}
