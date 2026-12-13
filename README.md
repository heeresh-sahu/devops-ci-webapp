
# DevOps CI Pipeline for a Small Web App

## Project Overview

This project demonstrates a Continuous Integration (CI)
pipeline using GitHub Actions.

A small Node.js application is used to demonstrate automated
dependency installation, application testing, and pipeline
failure handling.

## Technologies Used

- Node.js
- Express.js
- npm
- Git and GitHub
- GitHub Actions
- Supertest
- Docker

## Project Features

- Simple web application
- Automated testing
- Dependency installation
- GitHub Actions CI workflow
- Failure detection
- Docker container configuration

## Application Endpoints

| Endpoint | Description |
|----------|-------------|
| /        | Homepage |
| /health  | Health check |

## Run Locally

Clone the repository:

git clone YOUR_GITHUB_REPOSITORY_URL

Navigate to the project:

cd devops-ci-webapp

Install dependencies:

npm ci

Run tests:

npm test

Start the application:

npm start

Open:

http://localhost:3000

## CI Pipeline

The GitHub Actions workflow runs automatically
when code is pushed to main or a pull request
targets main.

Pipeline stages:

1. Checkout source code
2. Setup Node.js
3. Install dependencies
4. Execute automated tests

If any test fails, the CI pipeline fails.

## Docker

Build the image:

docker build -t devops-ci-webapp .

Run the container:

docker run -p 3000:3000 devops-ci-webapp

## Learning Outcomes

- Understanding Continuous Integration
- Creating GitHub Actions workflows
- Automating application testing
- Understanding CI failure handling
- Configuring Docker containers
