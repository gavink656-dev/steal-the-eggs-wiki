// js/footerText.js
document.addEventListener("DOMContentLoaded", function () {
    const paragraph = document.getElementById("footer-paragraph");
    const footer = document.querySelector("footer");
    const lastUpdated = footer.getAttribute("data-last-updated");
    
    paragraph.innerHTML = `Steal the Eggs (2018-2026) | Last Updated: ${lastUpdated} | Version: 3.0<br>
                           <br>
                           Acknowledgements: Special thanks to Microsoft Copilot and Google Gemini for their assistance in compiling this information.<br>
                           Contact: For inquiries, please contact gavink656 on Scratch<br>
                           Disclaimer: All information provided is for informational purposes only. © 2026 gavink656`;
});


