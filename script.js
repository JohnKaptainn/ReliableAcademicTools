// Existing order function (unchanged)
function orderService(serviceName, price) {
  const message = `Hello, I'm interested in purchasing the ${serviceName} at Ksh. ${price}. I am paying via Mpesa Send Money No. 0741924396 or Lipa Na Mpesa Till: 6164915.`;
  const phone = "254701730921"; // WhatsApp number
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
}

// Service descriptions
const serviceDescriptions = {
  "Stealthwriter Premium": "Humanizes up to 2,000 words per request with unlimited Ghost Words and unlimited Ninja Words, ideal for quick and efficient processing. Verification is through Google. Monthly subscription.",
  "Stealthwriter Standard": "Humanizes up to 1,000 words per request with unlimited Ninja Words and 50,000 Ghost Words (which may run out by the end of the second week depending on the rate it is being used). Monthly subscription.",
  "Writerhuman": "Humanizes up to 3,000 words per request, with a focus on natural, human-like text conversion. Monthly subscription.",
  "HIX Bypass": "Rewrites AI-generated content for human-like readability, up to 1,000 words per request. Monthly subscription.",
  "24hr Stealth Service": "Subscription lasts for 24 hours and humanizes up to 2,000 words per request. Comes with unlimited Ghost Words and unlimited Ninja Words. Direct logins provided to be entered on your personal Google profile.",
  "AI Removal Per Page": "AI is removed, work is proofread using Grammarly. Both AI detection and plagiarism reports are provided. Done in the shortest time possible.",
  
  "ChatGPT 4.5": "Unlimited chat requests and unlimited uploads of PDFs and images for various types of interaction. Monthly subscription.",
  "Claudie AI Pro": "Advanced Claude AI Pro access for detailed research and creative writing. Monthly subscription.",
  "DeepSeek": "Premium AI tool for data analysis, research, and deep content creation. Monthly subscription.",
  "SuperGrok Premium": "AI tool for massive content generation and real-time data analysis. Monthly subscription.",
  
  "AI & Plagiarism Check": "The client shares a file, which is then checked for AI detection and plagiarism. Both AI and plagiarism reports are provided in minimal time.",
  "Turnitin Slots (5)": "You are provided with a link that gives you 5 slots, each slot allowing you to check a single document. You can buy any number of slots, and the link is exclusively for your use. Per use.",
  "Shared Turnitin Bot": "Access via the Telegram app. Your files are safe with our bot. Provides unlimited checks. Monthly subscription.",
  "Limited Personal Bot": "Access via the Telegram app. Your files are safe with our bot. Allows 30 checks per day. Monthly subscription.",
  "Unlimited Personal Bot": "Access via the Telegram app. Your files are safe with our bot. Provides unlimited checks. Monthly subscription.",
  "Quilbot Premium": "Paraphrasing for an unlimited number of words per request, suitable for similarity and AI removal. Also checks AI-generated content. You can download reports. Monthly subscription.",
  "Grammarly Premium": "Detection and correction of grammar, along with AI and similarity detection. Monthly subscription.",
  
  "Article Unlocks": "Share the article details you wish to unlock and receive it as a PDF copy. Per use.",
  "Ebooks": "Share the book details you wish to unlock and receive it in PDF format. Per use.",
  "Coursehero": "Check if the question has been answered. If answered, share a clickable link to unlock it. Charges apply for each link unlocked, whether answered or not.",
  "Chegg": "Check if the question has been answered. If answered, share a clickable link to unlock it. Charges apply for each link unlocked, whether answered or not.",
  "Studypool": "Check if the question has been answered. If answered, share a clickable link to unlock it. Charges apply for each link unlocked, whether answered or not.",
  
  "Express VPN": "Access to servers in 105 countries, providing secure and private internet browsing. Monthly subscription.",
  "Nord VPN": "Access to servers in 127 countries, offering advanced security features and high-speed connections. Monthly subscription.",
  "Windscribe VPN": "Access to servers in 69+ countries, with customizable plans and strong privacy features. Monthly subscription.",
  
  "Netflix Premium": "Access to Ultra HD streaming on Netflix, cost applies for each device connected. Monthly subscription.",
  "DSTV Logins": "Access to all channels, including all soccer matches and other games for the DSTV Premium plan, cost applies for each device connected. Monthly subscription."
};

// Modal elements
const modal = document.getElementById("serviceModal");
const modalTitle = document.getElementById("modalTitle");
const modalPrice = document.getElementById("modalPrice");
const modalDescription = document.getElementById("modalDescription");
const proceedOrderBtn = document.getElementById("proceedOrderBtn");

let selectedServiceName = "";
let selectedPrice = 0;

// Show modal with details
function showDetails(serviceName, price) {
  selectedServiceName = serviceName;
  selectedPrice = price;
  modalTitle.textContent = serviceName;
  modalPrice.textContent = `Price: Ksh. ${price}`;
  modalDescription.textContent = serviceDescriptions[serviceName] || "No description available.";
  modal.style.display = "block";
}

// Close modal
function closeModal() {
  modal.style.display = "none";
}

// Handle proceed to order
proceedOrderBtn.addEventListener("click", () => {
  closeModal();
  orderService(selectedServiceName, selectedPrice);
});

// Close when clicking outside modal
window.onclick = function(event) {
  if (event.target === modal) {
    closeModal();
  }
};

// Theme selector logic
document.getElementById('themeSelector').addEventListener('change', function () {
  document.body.className = this.value + "-theme";
});
