# 🔥 HarmonyHub - Modern Music Streaming Web App

## 📌 Project Overview

HarmonyHub is a visually stunning, responsive, and modern music streaming web application built with a cutting-edge technology stack. It provides a seamless and immersive listening experience, complete with user authentication, playlist management, and AI-powered recommendations. The project is built on Next.js and leverages the power of Firebase for its backend services.

### Technology Stack

- **Framework**: [Next.js](https://nextjs.org/) (React)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with [ShadCN/UI](https://ui.shadcn.com/) for a component-based, utility-first approach.
- **Backend**: [Firebase](https://firebase.google.com/)
  - **Authentication**: Firebase Authentication for secure user sign-up and login.
  - **Database**: Firestore for storing user data, playlists, and music metadata in a scalable NoSQL database.
  - **Storage**: Firebase Storage for hosting audio files and cover art.
- **AI**: [Google AI](https://ai.google/) via [Genkit](https://firebase.google.com/docs/genkit) for intelligent music recommendations.
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 📌 Features

- **User Authentication**: Secure email/password and social login (Google) via Firebase Auth.
- **Premium Audio Player**: A feature-rich, persistent audio player with controls for play/pause, next/previous, shuffle, repeat, volume, and a seekable progress bar.
- **Playlist Management**: Users can create, view, and manage their personal playlists.
- **AI Music Recommendations**: GenAI-powered song suggestions based on listening history and preferences.
- **Dynamic UI**: A beautiful, dark-themed interface that's both immersive and intuitive.
- **Search Functionality**: (Future) Search for songs, artists, and playlists.
- **Responsive Design**: Fully responsive layout that works seamlessly on desktop, tablet, and mobile devices.
- **Trending Music**: Discover the most popular songs on the platform.

---

## 📌 Getting Started & Running Locally

To get the project up and running on your local machine, follow these steps.

### 1. Install Dependencies

First, ensure you have Node.js and npm installed. Then, install the project dependencies:

```bash
npm install
```

### 2. Set Up Environment Variables

Follow the "Firebase Setup Guide" below to get your Firebase project credentials and set up your `.env.local` file.

### 3. Run the Development Servers

This project requires two separate terminal processes to run concurrently: one for the Next.js web application and one for the Genkit AI server.

**Terminal 1: Start the Web App**

This command starts the main Next.js development server.

```bash
npm run dev
```

Your web app will be available at `http://localhost:9002`.

**Terminal 2: Start the AI Server**

This command starts the Genkit server in watch mode, which handles all AI-related tasks.

```bash
npm run genkit:watch
```

The Genkit developer UI will be available at `http://localhost:4000`.

---

## 📌 Project Structure

The project follows a clean, organized structure, making it easy to navigate and maintain.

```
/
├── public/                 # Static assets (images)
├── src/
│   ├── app/                # Next.js App Router: pages and layouts
│   │   ├── (auth)/         # Route group for auth pages
│   │   ├── dashboard/      # Protected dashboard routes
│   │   ├── api/            # API routes
│   │   └── layout.tsx      # Root layout
│   │   └── page.tsx        # Landing page
│   ├── components/         # Reusable UI components
│   │   ├── ui/             # ShadCN UI components
│   │   └── AppSidebar.tsx  # Main application sidebar
│   │   └── Player.tsx      # Audio player component
│   ├── context/            # React context providers (e.g., PlayerContext)
│   ├── lib/                # Helper functions, data, types, utils
│   │   ├── data.ts         # Mock data for development
│   │   ├── types.ts        # TypeScript type definitions
│   │   └── utils.ts        # Utility functions
│   ├── hooks/              # Custom React hooks
│   ├── ai/                 # Genkit AI flows for recommendations
│   └── styles/             # Global styles
│       └── globals.css     # Tailwind CSS base styles & theme variables
├── .env.local              # Environment variables
├── next.config.js          # Next.js configuration
└── tailwind.config.ts      # Tailwind CSS configuration
```

---

## 📌 Firebase Setup Guide

Follow these steps to connect your own Firebase project.

1.  **Create a Firebase Project**:
    - Go to the [Firebase Console](https://console.firebase.google.com/).
    - Click "Add project" and follow the setup instructions.

2.  **Add a Web App to Your Project**:
    - In your project's dashboard, click the web icon (`</>`) to add a new web app.
    - Register your app and copy the `firebaseConfig` object.

3.  **Set Up Environment Variables**:
    - Create a file named `.env.local` in the root of the project.
    - Add your Firebase configuration keys to this file:

      ```
      NEXT_PUBLIC_FIREBASE_API_KEY="YOUR_API_KEY"
      NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="YOUR_AUTH_DOMAIN"
      NEXT_PUBLIC_FIREBASE_PROJECT_ID="YOUR_PROJECT_ID"
      NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="YOUR_STORAGE_BUCKET"
      NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="YOUR_SENDER_ID"
      NEXT_PUBLIC_FIREBASE_APP_ID="YOUR_APP_ID"

      # For Genkit/Google AI
      GOOGLE_API_KEY="YOUR_GOOGLE_AI_API_KEY"
      ```

4.  **Enable Firebase Services**:
    - **Authentication**: 
      - In the Firebase Console, go to "Authentication" -> "Sign-in method".
      - Enable the desired providers, such as "Email/Password" and "Google".
      - **For Google Sign-In**: You will be prompted to set up your OAuth consent screen. Follow the instructions, providing an app name and user support email. For development, you can add `localhost` to the list of authorized domains.
    - **Firestore**: Go to "Firestore Database", create a database, and start in "production mode". You will need to configure security rules.
    - **Storage**: Go to "Storage", get started, and configure your storage bucket.

5.  **Configure Security Rules**:
    - **Firestore**: Go to your Firestore database "Rules" tab and paste the rules from the `firestore.rules` file in this project. This provides a secure-by-default setup.
    - **Storage**: Go to the "Storage" -> "Rules" tab and update the rules to allow public read access for media files. This allows the app to stream songs and display images. Use the following rule:
    ```
    rules_version = '2';
    service firebase.storage {
      match /b/{bucket}/o {
        // Allow public read access for all files
        match /{allPaths=**} {
          allow read;
          allow write: if request.auth != null; // Optional: Allow authenticated users to write
        }
      }
    }
    ```

---
## 📌 Adding Your Own Music

To add your own songs to HarmonyHub, follow this two-step process:

### Step 1: Upload Media to Firebase Storage

1.  **Go to Firebase Storage**: In the [Firebase Console](https://console.firebase.google.com/), navigate to the "Storage" section of your project.
2.  **Organize and Upload**: It's good practice to create folders to organize your files. For example, create an `audio` folder for songs and an `images/covers` folder for album art.
3.  **Upload Your Files**: Upload your `.mp3` (or other audio format) song file and its corresponding cover image.
4.  **Get the Download URL**:
    - After a file uploads, click on it in the Firebase console.
    - In the right-hand details pane, you'll find a "Download URL". This is the public URL for your file.
    - **Copy this URL**. You will need it for the next step.

### Step 2: Add Song Data to Firestore

1.  **Go to Firestore Database**: In the Firebase Console, navigate to the "Firestore Database" section.
2.  **Navigate to the `songs` Collection**: Find and select the `songs` collection from the list.
3.  **Add a New Document**: Click "Add document" to create a new entry for your song. You can either specify a unique ID or let Firestore auto-generate one.
4.  **Fill in the Song's Details**: Add the following fields to the document, making sure the field names match exactly:
    - `title` (string): The song title.
    - `artist` (string): The artist's name.
    - `album` (string): The album name.
    - `genre` (string): The song's genre.
    - `duration` (number): The song's length in seconds.
    - `plays` (number): Set this to `0` initially.
    - `createdAt` (timestamp): The date the song was added.
    - `audioUrl` (string): **Paste the Download URL** for your audio file from Step 1.
    - `coverUrl` (string): **Paste the Download URL** for your cover image from Step 1.
    - `artistId` (string): The ID of the artist (from the `artists` collection).
    - `id` (string): A unique ID for the song.

Once you save the document, the new song will be available in your HarmonyHub application!

---

## 📌 Database Schema

HarmonyHub uses Firestore with an optimized, scalable data structure.

- **`users/{userId}`**: Stores user profile information.
- **`songs/{songId}`**: Contains metadata for each song. The `audioUrl` and `coverUrl` fields are public URLs pointing to files hosted in Firebase Storage.
- **`playlists/{playlistId}`**: Defines user-created and system-generated playlists.
- **`artists/{artistId}`**: Stores information about music artists.
- **`history/{userId}/items/{historyId}`**: (Subcollection) Logs user listening history.

---

## 📌 Deployment

This app is optimized for deployment on [Firebase Hosting](https://firebase.google.com/docs/hosting) or any modern Jamstack hosting provider like Vercel or Netlify.

### Deploying to Firebase Hosting

1.  **Install Firebase CLI**:
    ```bash
    npm install -g firebase-tools
    ```

2.  **Login and Initialize**:
    ```bash
    firebase login
    firebase init hosting
    ```
    - Select your Firebase project.
    - Set `out` as your public directory (this is Next.js's default static export folder).
    - Configure as a single-page app (rewrite all urls to /index.html): **No**.

3.  **Build and Deploy**:
    ```bash
    npm run build
    firebase deploy
    ```
    _Note: For full Next.js features, you'll need to set up Cloud Functions for SSR. App Hosting is the recommended way to do this._

---

## 📌 Future Improvements

- **Real-time Lyrics Sync**: Display lyrics that scroll in sync with the currently playing audio.
- **Mini-Player**: A small, persistent player that remains visible while navigating the app.
- **Offline Mode**: Using service workers to cache songs for offline playback.
- **Advanced AI Playlists**: Generate entire playlists based on a user's mood, activity, or a simple text prompt.
- **Social Features**: Share songs and playlists with friends.
```