<h1> 📚 Book Library – React Native App </h1>

## Download Android APK

[Download Book Library APK](apk/app-release.apk)

[**Download Book Library APK (v1.0.0)**](https://github.com/SilviyaIvanova91/book-library-with-react-native/releases/latest)

<h3> 1. Project Overview </h3>

**Application Name:** Book Library  
**Category:** Books / Library  
**Purpose:**  
Book Library is a mobile application that allows users to explore, manage, and organize books. Users can browse the book catalog, view book details, add books to their favorites, and manage their shopping cart. Registered users can also add, edit, and delete their OWN books.

---

<h3> 2. Installation </h3>

### Requirements

- Node.js
- npm
- Expo Go (on your mobile device)

### Setup

1. Clone or download the project.
2. Open the project folder in VS Code.
3. Install dependencies:

```bash
npm install
```

4. Start the application:

```bash
npx expo start
```

5. Scan the QR code using Expo Go.

### Main Dependencies

If installing dependencies manually, use:

```bash
# Navigation
npm install @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs @react-navigation/elements
npx expo install react-native-screens react-native-safe-area-context

# Icons
npx expo install @expo/vector-icons

# API and storage
npm install axios
npx expo install @react-native-async-storage/async-storage

# Gestures and animations
npx expo install react-native-gesture-handler
npx expo install react-native-reanimated react-native-worklets

# Image Picker and Zoom
npx expo install expo-image-picker react-native-zoom-reanimated
```

---

## Demo Account

To test the application, you can use the following account:

- **Username (Email):** sis@abv.bg
- **Password:** 123123

The application uses Supabase as its backend database. The demo account provides access to additional books available in the application.

---

<h3> 3. User Access </h3>

- Guest (Not Logged In User)
  - Browse the home screen.
  - Explore the book catalog.
  - Filter books by category, with tab to category field.
  - View book details.
  - Add books to the shopping cart.
  - Register or log in.

- Authenticated User (Logged In User)
  - Access all main application sections.
  - Add books to favorites (Wishlist).
  - Add new books.
  - Edit and delete their own books.
  - View their profile.
  - Log out.

---

<h3> 4. Authentication </h3>
The application uses Supabase Authentication.

- Users can register with their email and password.
- Existing users can log in.
- Authentication errors are displayed when login or registration fails.
- User sessions are stored using AsyncStorage.
- Users remain logged in after restarting the application.
- Logging out ends the current session.

---

<h3> 5. Navigation </h3>
The application uses React Navigation.

- Main sections (Tab navigation):
  - Home
  - Catalog
  - Cart
  - Profile

- Nested navigation:
  - The Catalog contains screens for browsing books, filtering by category, and viewing book details.
  - Authentication navigation includes Wishlist, Login and Register screens.

---

<h3> 6. Book List and Details </h3>

- Catalog Screen
  - Displays available books.
  - Allows searching for books (from Home Page Search Bar).
  - Allows filtering by category (with tap to category).
  - Provides access to book details.
  - Supports swipe actions for editing and deleting books(for user, who create book).

- Book Details Screen
  - Displays information about a selected book:
  - Title
  - Author
  - Year
  - Category
  - Number of pages
  - Price
  - Cover image
  - Description

The selected book is passed through navigation parameters.

---

<h3> 7. Backend and Database </h3>
The application uses Supabase as its backend.

- Supabase provides:
  - Authentication.
  - PostgreSQL database.
  - Image storage.

Book information is stored in the books table.
Book cover images are stored in Supabase Storage.

---

<h3> 8. Data Operations (CRUD) </h3>
The application supports all four CRUD operations:

- Read (GET): Retrieve and display books from Supabase.
- Create (POST): Add new books.
- Update (PATCH): Edit existing books.
- Delete (DELETE): Remove books.

After a successful operation, the application refreshes the displayed data.

Users can manage their own books.

---

<h3> 9. Forms and Validation </h3>

**The application includes the following forms:**

- Login form.
- Registration form.
- Add Book form.
- Edit Book form.
- Check out form (Displayed when the user is ready to purchase the books in their cart.)

**Validation includes in RegisterScreen, AddBookeScreen and EditBookScreen:**

- Email must have a valid format.
- Password must meet the required length.
- Password must match with confirm password
- Required book fields cannot be empty.
- Year, page count, and price must contain valid numeric values.

---

<h3> 10. Native Mobile Features </h3>
The application includes mobile-specific functionality:

**Image Picker**

- Allows users to select a book cover image from their device when they add or edit books.
- Selected images can be uploaded to Supabase Storage.
- The uploaded image is displayed with the book.

**Pinch-to-Zoom**

- Allows users to zoom in and out using two fingers.
- Allows users to move up, down, left and right with one finger, when application is zoom.
- Provides a more flexible viewing experience.
- Supports interaction across application screens.

---

<h3> 11. Typical User Flow </h3>

1. The user opens the application.
2. The user registers or logs in.
3. The user explores the book catalog.
4. The user selects a book to view its details.
5. The user can add books to favorites or the shopping cart.
6. The user can add, edit, or delete their own books.
7. The user can access their profile and log out.

---

<h3> 12. Error Handling </h3>
The application handles common errors:

- Authentication errors: Displays messages when login or registration fails.
- Network errors: Handles problems when communicating with Supabase.
- Data errors: Displays feedback when adding, editing, or deleting books fails.
- Empty states: Displays appropriate messages when no books or favorites are available.
- Missing data: Handles missing book information and images.

---

<h3> 13. Technologies Used </h3>

- **React Native & Expo** – Mobile application development.
- **JavaScript** – Application logic.
- **React Navigation** – Screen navigation and tabs.
- **Supabase** – Backend, authentication, database and image storage.
- **PostgreSQL** – Database.
- **Axios** – API requests.
- **AsyncStorage** – Local session persistence.
- **React Native Gesture Handler** – Gesture handling.
- **React Native Reanimated & Worklets** – Animations.
- **React Native Zoom Reanimated** – Pinch-to-zoom functionality.
- **Expo Image Picker** – Selecting images from the device.
- **Expo Vector Icons** – Application icons.

---

**Project:** React Native – Exam Project

**Application:** Book Library
