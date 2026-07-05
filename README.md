# 🚀 Gitview – GitHub Analytics Mobile Dashboard

## 📌 Overview

**Gitview** is a modern, mobile-first GitHub analytics dashboard designed to help developers visualize their coding activity in a clean, insightful, and visually appealing way. Built using **React Native (Expo) and TypeScript**, Gitview leverages the **GitHub REST API** to fetch real-time data and transform it into meaningful insights such as commit streaks, repository statistics, language distribution, and contribution trends.

Unlike many traditional analytics tools, Gitview is designed with a **zero-storage architecture**, meaning it does not store any user data in a database. All data is fetched live directly from GitHub, ensuring simplicity, privacy, and a completely free experience.

---

## 🎯 Purpose of the Project

The main goal of Gitview is to:

* Provide developers with a **clear visualization of their GitHub activity**
* Help users understand their **coding habits and productivity**
* Serve as a **portfolio-level project** demonstrating API integration and UI/UX skills
* Offer a **lightweight and fast solution** without backend complexity

This project is ideal for:

* Students learning React Native
* Developers building portfolio projects
* Anyone interested in GitHub analytics

---

## 🔥 Key Features

### 📅 Commit Streak Tracking

* Calculates the user’s current coding streak
* Displays longest streak achieved
* Based on real GitHub commit activity

---

### 📊 Repository Statistics

* Total number of repositories
* Star count across all repositories
* Fork count and watchers
* Quick overview of user’s GitHub presence

---

### 💻 Language Usage Analysis

* Aggregates programming languages used across repositories
* Displays percentage-based usage
* Helps identify primary tech stack

---

### 📈 Contribution Trends

* Visual representation of coding activity over time
* Daily or weekly contribution patterns
* Helps track productivity growth

---

### 🎨 GitHub-Inspired UI

* Fully inspired by GitHub’s dark theme
* Clean, minimal, and developer-friendly design
* Consistent color palette and typography

---

## 🏗️ Tech Stack

### 📱 Frontend

* React Native (Expo)
* TypeScript
* Functional components with hooks

---

### 🌐 API Integration

* GitHub REST API
* Fetch API / Axios for network calls

---

### 🎨 Design System

* Custom styling based on GitHub UI
* Dark mode by default
* Responsive layout for all screen sizes

---

## 🎨 GitHub Color Palette

The UI strictly follows GitHub’s official dark theme colors:

### Background Colors

* `#0d1117` – Primary background
* `#161b22` – Cards and containers
* `#21262d` – Borders and separators

---

### Text Colors

* `#c9d1d9` – Primary text
* `#8b949e` – Secondary text
* `#f0f6fc` – Highlight text

---

### Accent Colors

* `#238636` – Green (success, streaks)
* `#2ea043` – Bright green
* `#1f6feb` – Blue (links, buttons)
* `#58a6ff` – Light blue

---

### Status Colors

* `#f85149` – Error
* `#d29922` – Warning
* `#a371f7` – Purple accent

---

## 📱 Application Screens

### 🏠 Dashboard Screen

The main screen of the app displaying:

* User profile (avatar, username)
* Current streak 🔥
* Total commits
* Top programming language
* Quick stats cards

---

### 📊 Analytics Screen

* Language distribution (pie chart)
* Contribution trends (line graph)
* Detailed activity insights

---

### 📁 Repository Screen

* List of all repositories
* Stars, forks, and language per repo
* Sorting and filtering options

---

### ⚙️ Settings Screen

* Theme settings (default dark mode)
* App preferences
* Future support for login/logout

---

## 🔌 API Endpoints Used

### 👤 User Data

GET `/users/{username}`
Used for:

* Avatar
* Name
* Followers
* Public repository count

---

### 📦 Repositories

GET `/users/{username}/repos`
Used for:

* Repo list
* Stars, forks, languages

---

### 💻 Languages

GET `/repos/{owner}/{repo}/languages`
Used to:

* Calculate language distribution

---

### 📅 Events

GET `/users/{username}/events`
Used for:

* Commit history
* Streak calculation

---

## 🧠 Data Processing Logic

### Commit Streak Calculation

1. Extract commit dates from PushEvents
2. Convert timestamps to date format
3. Remove duplicate dates
4. Sort dates in descending order
5. Count consecutive days

---

### Language Aggregation

* Fetch language data for each repository
* Combine all values
* Convert into percentage distribution

---

### Contribution Analysis

* Group commits by day or week
* Count number of commits
* Plot activity trends

---

## 📁 Project Structure

```
/src
 ├── screens
 │    ├── Dashboard.tsx
 │    ├── Analytics.tsx
 │    ├── RepoList.tsx
 │
 ├── components
 │    ├── Header.tsx
 │    ├── StatsCard.tsx
 │    ├── StreakCard.tsx
 │    ├── LanguageChart.tsx
 │
 ├── services
 │    ├── githubApi.ts
 │
 ├── utils
 │    ├── streakCalculator.ts
 │    ├── dataFormatter.ts
```

---

## ⚙️ Installation & Setup

### 1. Clone the Repository

```
git clone https://github.com/RAZERBOY786/Gitview.git
cd Gitview
```

---

### 2. Install Dependencies

```
npm install
```

---

### 3. Run the App

```
npm start
```

---

### 4. Run on Device

* Use Expo Go app
* Scan QR code

---

## ⚡ Performance Optimization

* Use parallel API calls (`Promise.all`)
* Reduce unnecessary re-renders
* Implement loading states
* Handle API errors gracefully

---

## 🔐 Security & Privacy

* No user data is stored
* No database is used
* All data fetched directly from GitHub
* Ensures complete user privacy

---

## ⚠️ Limitations

* Depends on GitHub API availability
* Limited to ~300 recent events
* No offline functionality
* No historical data tracking

---

## 🚀 Future Enhancements

* Add GitHub OAuth login
* Integrate GraphQL API for efficiency
* Add AI-based insights
* Generate shareable developer cards
* Add push notifications

---

## 💡 Use Cases

* Developer productivity tracking
* Portfolio showcase
* GitHub activity monitoring
* Learning API integration

---

## 🧪 Testing

* Test with multiple GitHub users
* Handle edge cases (no repos, no commits)
* Ensure UI responsiveness
* Validate API responses

---

## 🤝 Contribution

Contributions are welcome!
You can:

* Fork the repository
* Create a new branch
* Submit a pull request

---

## 📄 License

This project is open-source and available under the MIT License.

---

## 👨‍💻 Author

**Md Sahil Johan Islam**

* Passionate Developer
* Interested in Web & Mobile Development
* Focused on building real-world projects

---

## 🏁 Final Thoughts

Gitview is a powerful yet simple GitHub analytics application that demonstrates how real-time data can be transformed into meaningful insights. With its clean UI, efficient API usage, and zero-storage architecture, it stands out as a strong portfolio project.

This project reflects:

* Strong understanding of APIs
* Clean UI/UX design
* Efficient data handling
* Practical problem-solving skills

Start building, keep improving, and make it even better 🚀
