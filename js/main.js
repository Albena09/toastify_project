
let toastBox = document.getElementById("toastBox");
let successMsg =
  '<i class="fa-solid fa-circle-check"></i> Successfully installed tailwind CSS';
let errorMsg =
  ' <i class="fa-solid fa-circle-xmark"></i> Please fix the error! ';
let invalidMsg =
  ' <i class="fa-solid fa-circle-exclamation" style="color:orange" style="background:orange"></i> Invalid input, check again';

function showToast(msg) {
  let toast = document.createElement("div");
  toast.classList.add("toast");
  toast.innerHTML = msg;
  toastBox.appendChild(toast);

//  conditions
  if (msg.includes("error")) {
    toast.classList.add("error");
  }
  if (msg.includes("invalid")) {
    toast.classList.add("invalid");
  }
  // to remove the toast after 3 seconds
  setTimeout(() => {
    toast.remove();
  }, 3000);
}
