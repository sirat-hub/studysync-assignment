// STEP 1: Declare Variables & Data Types

const projectName = "StudySync"               // String
const totalUsers = 500                        // Number
const isVerified = true                       // Boolean
const features = ["AI Matching", "Tracking", "Credits", "Goal Setting"]  // Array
const currentUser = {                         // Object
    name: "Ayesha Zubair",
    role: "Junior",
    credits: 85
}

// STEP 2: Display Variables Using DOM

document.getElementById("projectName").innerHTML = "Project Name: " + projectName
document.getElementById("totalUsers").innerHTML  = "Total Users: " + totalUsers
document.getElementById("isVerified").innerHTML  = "Is Verified: " + isVerified
document.getElementById("features").innerHTML    = "Features: " + features
document.getElementById("currentUser").innerHTML = "User: " + currentUser.name + " | Role: " + currentUser.role + " | Credits: " + currentUser.credits

// STEP 3: Arrow Function

const showProjectSummary = () => {
    document.getElementById("summary").innerHTML = `
        <h3>📚 StudySync - Project Summary</h3>
        <p>✅ Project Name: ${projectName}</p>
        <p>✅ Total Registered Users: ${totalUsers}</p>
        <p>✅ Identity Verified: ${isVerified}</p>
        <p>✅ Key Features: ${features.join(", ")}</p>
        <p>✅ Logged In User: ${currentUser.name}</p>
        <p>✅ User Role: ${currentUser.role}</p>
        <p>✅ Credits Earned: ${currentUser.credits}</p>
        <p>✅ Status: System is running successfully!</p>
    `
}

// STEP 4: Click Event

const summaryBtn = document.getElementById("summaryBtn")
console.log(summaryBtn)
summaryBtn.addEventListener("click", showProjectSummary)