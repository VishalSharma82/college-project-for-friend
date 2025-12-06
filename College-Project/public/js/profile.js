// Profile Photo Preview
document.getElementById("profileImage").addEventListener("change", function () {
    let file = this.files[0];
    if (file) {
        let reader = new FileReader();
        reader.onload = function (e) {
            document.getElementById("profilePreview").src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
});

// SAVE PROFILE (LOCAL STORAGE)
function saveProfile() {
    const profile = {
        name: document.getElementById("studentName").value,
        rollno: document.getElementById("rollno").value,
        course: document.getElementById("course").value,
        phone: document.getElementById("phone").value,
        email: document.getElementById("email").value,
        skills: document.getElementById("skills").value,
        linkedin: document.getElementById("linkedin").value
    };

    localStorage.setItem("studentProfile", JSON.stringify(profile));
    alert("Profile Saved Successfully!");
}
// Load saved profile
function loadProfile() {
    const data = JSON.parse(localStorage.getItem("studentProfile"));
    if (!data) return;

    // View Mode
    document.getElementById("viewName").innerText = data.name;
    document.getElementById("viewCourse").innerText = data.course;
    document.getElementById("viewRoll").innerText = data.rollno;
    document.getElementById("viewEmail").innerText = data.email;
    document.getElementById("viewPhone").innerText = data.phone;
    document.getElementById("viewSkills").innerText = data.skills;
    document.getElementById("viewLinkedin").href = data.linkedin;
    document.getElementById("viewResume").href = data.resume || "#";

    if (data.photo) {
        document.getElementById("viewPhoto").src = data.photo;
    }
}

// Switch to Edit Mode
function enableEditMode() {
    document.getElementById("profileView").style.display = "none";
    document.getElementById("profileEdit").style.display = "block";

    const data = JSON.parse(localStorage.getItem("studentProfile"));
    if (data) {
        studentName.value = data.name;
        rollno.value = data.rollno;
        course.value = data.course;
        phone.value = data.phone;
        email.value = data.email;
        skills.value = data.skills;
        linkedin.value = data.linkedin;

        if (data.photo) {
            profilePreview.src = data.photo;
        }
    }
}

// Cancel Edit
function cancelEdit() {
    document.getElementById("profileEdit").style.display = "none";
    document.getElementById("profileView").style.display = "block";
}

// Photo Preview
document.getElementById("profileImage").addEventListener("change", function () {
    let reader = new FileReader();
    reader.onload = function (e) {
        document.getElementById("profilePreview").src = e.target.result;
    };
    reader.readAsDataURL(this.files[0]);
});

// Save Profile
function saveProfile() {
    const profile = {
        name: studentName.value,
        rollno: rollno.value,
        course: course.value,
        phone: phone.value,
        email: email.value,
        skills: skills.value,
        linkedin: linkedin.value,
        photo: document.getElementById("profilePreview").src
    };

    localStorage.setItem("studentProfile", JSON.stringify(profile));

    alert("Profile Saved Successfully!");
    location.reload();
}
