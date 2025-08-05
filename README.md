# Social-Sync Backend

This is the backend for Social-Sync, a social media application that allows users to upload images, generate AI-powered captions, and store posts in a database.

## Description

Social-Sync is a modern social media backend that handles image uploads, generates creative captions using Gemini AI, and manages post data with a MongoDB database. This project is designed to be scalable and easy to integrate with a frontend application.

## Features

* **Image Uploads:** Seamlessly upload images to [ImageKit.io](https://imagekit.io/) for efficient storage and delivery.
* **AI-Powered Captions:** Automatically generate engaging and relevant captions for your images using Google's Gemini AI.
* **Post Management:** Store and retrieve post data, including image URLs and captions, from a MongoDB database.
* **Scalable Architecture:** Built with a clean and organized structure to allow for future expansion and new features.

## Technologies Used

* **[Node.js](https://nodejs.org/)** - JavaScript runtime environment
* **[Express.js](https://expressjs.com/)** - Web framework for Node.js
* **[MongoDB](https://www.mongodb.com/)** - NoSQL database for storing post data
* **[Mongoose](https://mongoosejs.com/)** - ODM library for MongoDB
* **[ImageKit.io](https://imagekit.io/)** - Image storage and delivery service
* **[Google Gemini AI](https://ai.google.dev/)** - AI model for caption generation
* **[Multer](https://github.com/expressjs/multer)** - Middleware for handling `multipart/form-data` (file uploads)

## Setup and Installation

To get a local copy up and running, follow these simple steps.

### Prerequisites

* Node.js and npm installed
* A MongoDB Atlas account or a local MongoDB instance
* An ImageKit.io account
* A Google AI API key for Gemini

### Installation

1.  **Clone the repository:**
    ```sh
    git clone [https://github.com/ashishkum25/Social-Sync.git](https://github.com/ashishkum25/Social-Sync.git)
    ```
2.  **Navigate to the project directory:**
    ```sh
    cd Social-Sync
    ```
3.  **Install NPM packages:**
    ```sh
    npm install
    ```
4.  **Create a `.env` file** in the root directory and add the following environment variables:

    ```env
    PORT=3000
    MONGO_URI=<your_mongodb_connection_string>
    IMAGEKIT_PUBLIC_KEY=<your_imagekit_public_key>
    IMAGEKIT_PRIVATE_KEY=<your_imagekit_private_key>
    IMAGEKIT_URL_ENDPOINT=<your_imagekit_url_endpoint>
    GEMINI_API_KEY=<your_gemini_api_key>
    ```

5.  **Start the server:**
    ```sh
    npm start
    ```

## API Endpoints

The following are the main API endpoints available:

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/posts/upload` | Upload an image and create a new post with an AI-generated caption. |
| `GET` | `/api/posts` | Get a list of all posts. |
| `GET` | `/api/posts/:id` | Get a single post by its ID. |

## Usage

Once the server is running, you can use a tool like [Postman](https://www.postman.com/) or integrate a frontend application to interact with the API endpoints.

### Example: Uploading an Image

* **Endpoint:** `POST /api/posts/upload`
* **Method:** `POST`
* **Body:** `form-data`
    * **Key:** `image`
    * **Type:** `File`
    * **Value:** Select an image from your local machine.

## Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

If you have a suggestion that would make this better, please fork the repo and create a pull request. You can also simply open an issue with the tag "enhancement".

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## License

Distributed under the MIT License. See `LICENSE` for more information.