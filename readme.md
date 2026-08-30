# GitHub User Search

## Project Overview

GitHub User Search is a mini web application that uses the GitHub REST API to fetch and display GitHub user information dynamically.

Users can enter a GitHub username into the search box and view profile information such as their name, profile picture, bio, repositories, followers, following, location and GitHub profile link.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Fetch API
- GitHub REST API
- DOM Manipulation

## API Used

This project uses the GitHub REST API.

API Endpoint:

https://api.github.com/users/{username}

For example:

https://api.github.com/users/octocat

The API returns information about a public GitHub user in JSON format.

## Features

- Search GitHub users
- Fetch data dynamically
- Display profile picture
- Display name and username
- Display biography
- Display repository count
- Display followers
- Display following
- Display location
- Display company
- Display personal website
- Display account creation date
- Link to GitHub profile
- Loading state
- Error state
- Responsive design
- Enter key support

## Fetch API

The project uses JavaScript's Fetch API to make HTTP requests.

Example:

```javascript
const response = await fetch(
    "https://api.github.com/users/" + username
);

const data = await response.json();