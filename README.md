# Electrigator - EV Route Planner

## Project Overview

Electrigator is a web-based route planner designed specifically for electric vehicle (EV) drivers, providing realistic energy consumption estimates by incorporating scientifically documented factors that significantly impact actual EV energy usage.

## Background & Motivation

Traditional route planners often rely on average consumption rates, which can lead to imprecise range and energy estimates. Research in energy modeling for electric vehicles demonstrates that energy consumption varies considerably depending on driving and environmental conditions.

This project addresses this gap by incorporating real-world factors that research has proven to significantly affect EV energy consumption:

- **Road Topography (Elevation Profile)**: Hills and elevation changes dramatically impact energy usage
- **Ambient Temperature**: Battery efficiency and total energy consumption are markedly influenced by temperature, especially in cold environments where both reduced battery performance and increased heating energy affect range ([MDPI Study](https://www.mdpi.com/1996-1073/18/8/1994))
- **Vehicle-Specific Parameters**: Mass and battery capacity of the specific EV model

Studies show that models incorporating physical resistances and contextual data from real-world driving conditions provide significantly more accurate results than those based on average consumption ([ScienceDirect Study](https://www.sciencedirect.com/science/article/pii/S0142061525006647)).

## Project Scope

This project is developed as a **proof of concept** with the following objectives:

- Provide more realistic energy consumption estimates for EV route planning
- Incorporate environmental and vehicle-specific factors into calculations
- Deliver a user-friendly interface for route planning
- Validate functionality through pilot user testing with actual EV owners

## Key Features

- **Realistic Energy Modeling**: Physics-based calculations incorporating multiple resistance factors
- **Elevation-Aware Routing**: Integration of road topography data for accurate energy estimates
- **Temperature Compensation**: Adjustments for ambient temperature effects on battery and vehicle systems
- **Vehicle Profiles**: Support for different EV models with specific parameters
- **Secure Architecture**: Implementation of secure software development principles
- **Role-Based Access Control**: User authentication and authorization system
- **Quality Assurance**: Comprehensive test coverage and maintainable codebase

## Technical Approach

The project combines principles from:

### Secure Software Development
- Protection of user data
- Defense against common web vulnerabilities
- Role-based access control implementation
- Secure authentication mechanisms

### Software Quality
- Comprehensive test coverage
- Code stability and reliability
- Maintainable and well-documented code
- Performance optimization

## Validation

The system will be validated through pilot user testing with EV owners who can provide feedback on:
- User experience and interface usability
- Functionality and feature completeness
- Accuracy and realism of energy consumption estimates
- Real-world applicability of route recommendations

## Technology Stack

- **Backend**: Laravel (PHP)
- **Frontend**: React/TypeScript with Vite
- **Database**: PostgreSQL
- **Testing**: PHPUnit, Jest/Vitest

## Getting Started

### Prerequisites

- PHP 8.x or higher
- Composer
- Node.js and npm
- Database (PostgreSQL)

### Installation

```bash
# Install PHP dependencies
composer install

# Install JavaScript dependencies
npm install

# Set up environment configuration
cp .env.example .env
php artisan key:generate

# Run database migrations
php artisan migrate

# Build frontend assets
npm run build
```

### Development

```bash
# Start the development server
composer run dev
