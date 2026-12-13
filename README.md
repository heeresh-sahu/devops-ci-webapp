# DevOps CI Pipeline for a Small Web App

A beginner-friendly DevOps project demonstrating Continuous Integration (CI) using GitHub Actions, automated testing, Node.js, Express.js, and Docker.

## Table of Contents

- [Project Overview](#project-overview)
- [Project Objectives](#project-objectives)
- [Technologies Used](#technologies-used)
- [Project Features](#project-features)
- [Project Structure](#project-structure)
- [Application Endpoints](#application-endpoints)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Running Automated Tests](#running-automated-tests)
- [CI Pipeline](#ci-pipeline)
- [Test Gate](#test-gate)
- [Server Configuration](#server-configuration)
- [Docker Configuration](#docker-configuration)
- [Learning Outcomes](#learning-outcomes)

## Project Overview

This project demonstrates how to implement a Continuous Integration pipeline for a small Node.js web application.

The pipeline is configured using GitHub Actions to automatically install dependencies, execute automated tests, and build a Docker image whenever code is pushed to the `main` branch or a pull request targets the `main` branch.

The primary objective is to ensure that application changes are tested automatically and that the pipeline reports a failure if any step does not complete successfully.

## Project Objectives

The main objectives of this project are:

- Create a small web application using Node.js and Express.js.
- Configure an automated CI workflow using GitHub Actions.
- Install project dependencies automatically.
- Execute automated tests as part of the CI process.
- Prevent the Docker image build from proceeding when tests fail.
- Configure the application to run inside a Docker container.
- Document the complete setup and execution process.

## Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Web application framework |
| npm | Dependency management |
| Git | Version control |
| GitHub | Source code hosting |
| GitHub Actions | Continuous Integration automation |
| Node.js Test Runner | Automated testing |
| Supertest | HTTP endpoint testing |
| Docker | Application containerization |

## Project Features

- Lightweight Node.js web application.
- REST endpoints for application access and health checks.
- Automated dependency installation.
- Automated application testing.
- GitHub Actions CI workflow.
- Pipeline failure detection.
- Docker image build.
- Environment-based server configuration.

## Project Structure

```text
devops-ci-webapp/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── tests/
│   └── app.test.js
│
├── .dockerignore
├── .gitignore
├── Dockerfile
├── README.md
├── app.js
├── server.js
├── package.json
└── package-lock.json
```

## Application Endpoints

The application provides the following endpoints:

| Endpoint | Description |
|---|---|
| `/` | Returns the welcome message and application status |
| `/health` | Returns the application health status |

### Example Responses

**Homepage (`/`)**

```json
{
  "message": "Welcome to my DevOps CI Pipeline Project!",
  "status": "Application is running successfully"
}
```

**Health Check (`/health`)**

```json
{
  "status": "OK"
}
```

## Prerequisites

Make sure the following tools are installed:

- Node.js (version 22)
- npm
- Git
- Docker Desktop (for Docker-related steps)

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/heeresh-sahu/devops-ci-webapp.git
```

### 2. Navigate to the Project Directory

```bash
cd devops-ci-webapp
```

### 3. Install Dependencies

```bash
npm ci
```

### 4. Run Automated Tests

```bash
npm test
```

### 5. Start the Application

```bash
npm start
```

The application will run on:

```text
http://localhost:3000
```

Open the following URLs in your browser to verify the application:

- http://localhost:3000
- http://localhost:3000/health

## Running Automated Tests

Automated tests are implemented using Node.js's built-in test runner and Supertest.

The tests validate the application's HTTP endpoints and expected responses.

Run the tests using:

```bash
npm test
```

The test command executes the test files inside the `tests` directory.

The CI workflow runs these tests automatically whenever a qualifying push or pull request triggers the workflow.

## CI Pipeline

The Continuous Integration workflow is configured in:

```text
.github/workflows/ci.yml
```

The workflow uses GitHub Actions and runs on:

- Push events to the `main` branch.
- Pull requests targeting the `main` branch.

### Pipeline Stages

The CI pipeline performs the following steps:

1. **Checkout Source Code** – Retrieves the latest repository code.
2. **Setup Node.js** – Configures Node.js version 22.
3. **Install Dependencies** – Installs dependencies using `npm ci`.
4. **Run Automated Tests** – Executes the test suite using `npm test`.
5. **Build Docker Image** – Builds the application Docker image.

### Pipeline Execution Flow

```text
Developer Pushes Code
         |
         v
GitHub Actions Triggered
         |
         v
Checkout Source Code
         |
         v
Setup Node.js
         |
         v
Install Dependencies
         |
         v
Run Automated Tests
         |
         v
Tests Passed?
    /         \
  Yes          No
   |            |
   v            v
Build Docker   Pipeline
Image          Failed
   |
   v
Pipeline Successful
```

## Test Gate

Automated testing acts as a quality gate in the CI pipeline.

The workflow executes:

```bash
npm test
```

If all tests pass, the pipeline continues to the Docker image build stage.

If any test fails, the command returns a non-zero exit code. GitHub Actions marks the job as failed and does not proceed to the subsequent Docker build step.

This ensures that the Docker image is built only after successful execution of the automated tests.

## Server Configuration

The application uses Express.js to handle HTTP requests.

The server configuration includes:

- Environment-based port configuration.
- Default application port: `3000`.
- Listening on `0.0.0.0` for container accessibility.
- Separate application and server files.

The application can use the `PORT` environment variable to configure its listening port.

## Docker Configuration

The application includes a Dockerfile to package the Node.js application into a Docker image.

### Build Docker Image

```bash
docker build -t devops-ci-webapp .
```

### Run Docker Container

```bash
docker run -d -p 3001:3000 --name devops-ci-webapp-container devops-ci-webapp
```

### Access the Application

Open:

```text
http://localhost:3001
```

Health check:

```text
http://localhost:3001/health
```

### Stop the Container

```bash
docker stop devops-ci-webapp-container
```

### Remove the Container

```bash
docker rm devops-ci-webapp-container
```

## Learning Outcomes

Through this project, I gained practical experience with:

- Understanding Continuous Integration concepts.
- Creating automated workflows using GitHub Actions.
- Managing Node.js application dependencies.
- Writing and executing automated tests.
- Implementing test gates in CI pipelines.
- Configuring an application server.
- Building and running Docker containers.
- Managing source code using Git and GitHub.
- Understanding how CI helps improve software quality.

## Project Repository

GitHub: https://github.com/heeresh-sahu/devops-ci-webapp

---

**Project Type:** Beginner DevOps / Continuous Integration

**Status:** CI pipeline and Docker image build successfully verified.