async function fetchData() {
    const resultDiv = document.getElementById('result');
    resultDiv.innerText = 'Loading...';

    try {
        // THE KEY PART: Match the folder structure exactly
        const response = await fetch('/scripts/php/get_data.php');

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        // Pretty print the JSON result
        resultDiv.innerHTML = `<strong>Status:</strong> ${data.status}<br>` +
            `<pre>${JSON.stringify(data, null, 2)}</pre>`;

    } catch (error) {
        console.error(error);
        resultDiv.innerHTML = `<span style="color:red;">Error: ${error.message}</span>`;
    }
}