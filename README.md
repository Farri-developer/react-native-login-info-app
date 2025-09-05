# React Native Login & User Info App

A beautiful, animated React Native app with a dark theme.

## Features

- **Login Screen**  
  - Modern UI, dark theme  
  - Hardcoded credentials:  
    - Username: `admin`  
    - Password: `12345678`  
  - Animated login button  
  - Error message for wrong credentials

- **User Information Form**  
  - Inputs: Name, Age, Gender (buttons), Qualification  
  - Stylish, rounded, dark-themed inputs  
  - Animated Save and Logout buttons  
  - Logout returns to Login screen

- **User Detail Screen**  
  - Shows entered info in a card layout  
  - Animated Back and Back to Login buttons  
  - Back returns to form (with data), Back to Login returns to login

## Packages Used

- `@react-navigation/native`
- `@react-navigation/stack`
- `react-native-gesture-handler`

## Installation & Running

1. **Clone or copy this folder to your computer.**
2. Open the folder in VS Code.
3. Install dependencies:
   ```
   npm install @react-navigation/native @react-navigation/stack react-native-gesture-handler
   ```
4. Start Metro bundler (recommended to clear cache):
   ```
   npx react-native start --reset-cache
   ```
5. In a new terminal, run the app:
   ```
   npx react-native run-android
   ```
   or
   ```
   npx react-native run-ios
   ```
6. The app will open with the login screen.

## Usage

- Login with:
  - Username: `admin`
  - Password: `12345678`
- Fill the user info form and save.
- View details in a card.
- Use Back/Logout/Back to Login buttons to navigate.

---

**Note:**  
Make sure your environment is set up for React Native development.  
See [React Native Docs](https://reactnative.dev/docs/environment-setup) for