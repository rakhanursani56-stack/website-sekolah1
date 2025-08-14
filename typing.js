document.addEventListener("DOMContentLoaded", function () {
  const text = "Selamat Datang di Website Resmi";
  const typingElement = document.getElementById("typing-text");
  let index = 0;

  function type() {
    if (index < text.length) {
      typingElement.textContent += text.charAt(index);
      index++;
      setTimeout(type, 100);
    }
  }

  type();
});
