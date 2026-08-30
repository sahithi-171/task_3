// ==========================================
// GITHUB USER SEARCH APP
// ==========================================


// Get HTML elements from the DOM

const usernameInput =
    document.getElementById("usernameInput");

const searchButton =
    document.getElementById("searchButton");

const loading =
    document.getElementById("loading");

const errorMessage =
    document.getElementById("errorMessage");

const errorText =
    document.getElementById("errorText");

const userContainer =
    document.getElementById("userContainer");

const initialMessage =
    document.getElementById("initialMessage");


// User information elements

const avatar =
    document.getElementById("avatar");

const nameElement =
    document.getElementById("name");

const usernameElement =
    document.getElementById("username");

const bio =
    document.getElementById("bio");

const repositories =
    document.getElementById("repositories");

const followers =
    document.getElementById("followers");

const following =
    document.getElementById("following");

const locationElement =
    document.getElementById("location");

const company =
    document.getElementById("company");

const blog =
    document.getElementById("blog");

const createdAt =
    document.getElementById("createdAt");

const profileLink =
    document.getElementById("profileLink");


// ==========================================
// GITHUB API URL
// ==========================================

const API_URL =
    "https://api.github.com/users/";


// ==========================================
// SEARCH BUTTON
// ==========================================

searchButton.addEventListener(
    "click",
    searchUser
);


// ==========================================
// ENTER KEY SUPPORT
// ==========================================

usernameInput.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Enter") {

            searchUser();

        }

    }
);


// ==========================================
// SEARCH USER
// ==========================================

async function searchUser() {

    // Get username from input

    const usernameValue =
        usernameInput.value.trim();


    // Check if input is empty

    if (usernameValue === "") {

        showError(
            "Please enter a GitHub username."
        );

        return;
    }


    // Show loading

    loading.classList.remove("hidden");

    errorMessage.classList.add("hidden");

    userContainer.classList.add("hidden");

    initialMessage.classList.add("hidden");


    try {

        console.log(
            "Searching for:",
            usernameValue
        );


        // Call GitHub API

        const response =
            await fetch(
                API_URL +
                encodeURIComponent(usernameValue)
            );


        console.log(
            "API response:",
            response
        );


        // Check if API request was successful

        if (!response.ok) {

            if (response.status === 404) {

                throw new Error(
                    "GitHub user not found."
                );

            }

            throw new Error(
                "Something went wrong with the GitHub API."
            );

        }


        // Convert response to JSON

        const data =
            await response.json();


        console.log(
            "User data:",
            data
        );


        // Display user information

        displayUser(data);


    }

    catch (error) {

        console.error(
            "Error:",
            error
        );

        showError(
            error.message
        );

    }

    finally {

        // Hide loading

        loading.classList.add("hidden");

    }

}


// ==========================================
// DISPLAY USER
// ==========================================

function displayUser(data) {


    // Profile image

    avatar.src =
        data.avatar_url;

    avatar.alt =
        data.login +
        "'s GitHub profile picture";


    // Name

    nameElement.textContent =
        data.name ||
        "Name not available";


    // Username

    usernameElement.textContent =
        "@" +
        data.login;


    // Bio

    bio.textContent =
        data.bio ||
        "No bio available";


    // Statistics

    repositories.textContent =
        data.public_repos;

    followers.textContent =
        data.followers;

    following.textContent =
        data.following;


    // Location

    locationElement.textContent =
        data.location ||
        "Not available";


    // Company

    company.textContent =
        data.company ||
        "Not available";


    // Blog

    blog.textContent =
        data.blog ||
        "Not available";


    // Account creation date

    const date =
        new Date(data.created_at);

    createdAt.textContent =
        date.toLocaleDateString();


    // GitHub profile link

    profileLink.href =
        data.html_url;


    // Show user container

    userContainer.classList.remove(
        "hidden"
    );

    // Hide other messages

    errorMessage.classList.add(
        "hidden"
    );

    initialMessage.classList.add(
        "hidden"
    );

}


// ==========================================
// SHOW ERROR
// ==========================================

function showError(message) {

    errorText.textContent =
        message;

    errorMessage.classList.remove(
        "hidden"
    );

    userContainer.classList.add(
        "hidden"
    );

    loading.classList.add(
        "hidden"
    );

    initialMessage.classList.add(
        "hidden"
    );

}