# Malaria Outbreak Event App

By Shepherd Maverudze

This project is a React-based web application built for a DHIS2 technical assessment. It connects to a local DHIS2 instance, dynamically fetches event program metadata, renders a data entry form, allows users to select an organisation unit, and submits event data directly into DHIS2.

## Features

- Fetches event program metadata from DHIS2 using the REST API
- Dynamically renders form fields based on DHIS2 data elements
- Allows organisation unit selection
- Submits event data directly to DHIS2
- Data entered in the React app is visible in DHIS2 Event Reports

## Tech Stack

- React
- Vite
- JavaScript
- DHIS2
- Docker
- PostgreSQL / PostGIS

## DHIS2 Setup

A local DHIS2 instance was run using Docker.

### Docker services used

- `dhis2/core:2.40.6`
- `postgis/postgis:12-3.3`

### Local access

- DHIS2: `http://localhost:8080`
- React app: `http://localhost:5173`

### DHIS2 configuration completed

A simple **Event Program** named **Malaria Outbreak Event** was configured in DHIS2 with the following fields:

- Name (Text)
- Age (Number)
- Cough (Yes/No)
- Fever (Yes/No)
- Headache (Yes/No)

### Organisation units used

- Harare Province
- Bulawayo Province

### DHIS2 identifiers used in the demo

- Program ID: `eI7JA3Wqxll`
- Program Stage ID: `upUpKHm4vkU`

## React App Setup

### 1. Clone the repository

```bash
git clone https://github.com/maverudze/malaria-react-app.git
cd malaria-react-app
