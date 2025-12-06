document.addEventListener("DOMContentLoaded", () => {
    // Modal elements
    const modal = document.getElementById("jobModal");
    const modalCompanyName = document.getElementById("modalCompanyName");
    const modalJobDesc = document.getElementById("modalJobDesc");
    const closeBtn = document.querySelector(".close");

    // Job descriptions
    const jobDescriptions = {
        "HCL": "HCL is a service-based company offering roles in software development, testing, and consulting.\nSalary: 5 LPA.\nMinimum CGPA required: 7.",
        "Infosys": "Infosys is a product-based company hiring for software engineering roles.\nSalary: 5 LPA.\nMinimum CGPA required: 7.",
        "TCS": "TCS is a service-based company with multiple IT roles available.\nSalary: 4 LPA.\nMinimum CGPA required: 7."
    };

    // Apply links
    const applyLinks = {
        "HCL": "https://www.hcltech.com/careers",
        "Infosys": "https://www.infosys.com/careers.html",
        "TCS": "https://www.tcs.com/careers/india"
    };

    // Loop through each company card
    document.querySelectorAll(".upcoming-company").forEach(companyDiv => {
        const companyName = companyDiv.querySelector("h2").innerText;

        // Job Description button
        const jobDescBtn = companyDiv.querySelector(".job-desc-btn");
        jobDescBtn.addEventListener("click", () => {
            modalCompanyName.innerText = companyName;
            modalJobDesc.innerText = jobDescriptions[companyName] || "Job description not available.";
            modal.style.display = "block";
        });

        // Apply Now button
        const applyBtn = companyDiv.querySelector(".apply-btn");
        applyBtn.addEventListener("click", () => {
            const url = applyLinks[companyName];
            if (url) {
                window.open(url, "_blank");
            } else {
                alert("Application link not available.");
            }
        });
    });

    // Close modal
    closeBtn.onclick = () => modal.style.display = "none";
    window.onclick = (event) => {
        if (event.target == modal) modal.style.display = "none";
    };
});
