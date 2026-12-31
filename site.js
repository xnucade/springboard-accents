const copy = document.querySelector("#copy-url");
const url = document.querySelector("#source-url");
const status = document.querySelector("#copy-status");

copy.hidden = false;
copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(url.value);
    copy.textContent = "Copied";
    status.textContent = "Paste the copied URL in the Sources tab in jinsb.";
  } catch {
    url.focus();
    url.select();
    status.textContent = "The URL is selected. Copy it and paste it in the Sources tab in jinsb.";
  }
});
