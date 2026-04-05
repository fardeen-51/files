async function uploadFile() {
    const fileInput = document.getElementById("fileInput");
    const output = document.getElementById("output");

    const file = fileInput.files[0];

    if (!file) {
        output.innerText = "Please select a file!";
        return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
        const response = await fetch("http://127.0.0.1:5000/upload", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        output.innerText =
            `File: ${data.name}\n\nPreview:\n${data.content}`;

    } catch (error) {
        output.innerText = "Error connecting to backend";
        console.error(error);
    }
}