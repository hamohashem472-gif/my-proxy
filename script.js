const goButton = document.querySelector("button");
const urlInput = document.querySelector("input");

goButton.addEventListener("click", () => {
  let address = urlInput.value.trim();

  if (!address) {
    alert("اكتب رابط الأول");
    return;
  }

  if (!/^https?:\/\//i.test(address)) {
    address = "https://" + address;
  }

  try {
    const url = new URL(address);

    if (url.protocol !== "https:" && url.protocol !== "http:") {
      throw new Error("Invalid protocol");
    }

    window.open(url.href, "_blank", "noopener,noreferrer");
  } catch {
    alert("الرابط غير صحيح");
  }
});
