# Kintone Book Management MCP Application

This project is a Kintone book management application that exposes a tool via the Model Context Protocol (MCP).

## Setup

To set up the project, follow these steps:

1.  **Clone the repository:**

    ```bash
    git clone <repository-url>
    cd kintone-bookmanage-mcp
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Configure environment variables:**

    Create a `.env` file in the root directory of the project with the following variables:

    ```
    KINTONE_BASE_URL=YOUR_KINTONE_BASE_URL
    KINTONE_API_TOKEN=YOUR_KINTONE_API_TOKEN
    KINTONE_APP_ID=YOUR_KINTONE_APP_ID
    KINTONE_REQUEST_FIELDS=YOUR_KINTONE_REQUEST_FIELDS
    ```

    Replace the placeholder values with your actual Kintone environment details.

## Running the Application

To run the application, you need to build it first and then start the server.

1.  **Build the project:**

    ```bash
    npm run build
    ```

2.  **Start the server:**

    ```bash
    node build/index.js
    ```

    The server will run and expose the MCP tool.

## Usage

This application exposes a tool named `get-book-information` which can be called using `mcp-cli` (if installed globally) or by interacting with the `build/index.js` directly.

To call the `get-book-information` tool (assuming `mcp-cli` is available and configured):

```bash
mcp-cli call get-book-information
```

This will fetch book records from your Kintone application and return formatted information.