const BASE_URL = "https://schematix2.onrender.com";

// 🔍 Ask query
export async function askQuery(query) {
try {
const res = await fetch(`${BASE_URL}/ask`, {
method: "POST",
headers: {
"Content-Type": "application/json",
},
body: JSON.stringify({
query: query,
k: 5,
topic_k: 3,
}),
});


if (!res.ok) {
  console.error("Server error:", res.status);
  return null;
}

const data = await res.json();
return data;


} catch (err) {
console.error("API error:", err);
return null;
}
}

// 📤 Upload file
export async function uploadFile(file) {
try {
const formData = new FormData();
formData.append("file", file);


const res = await fetch(`${BASE_URL}/upload`, {
  method: "POST",
  body: formData,
});

if (!res.ok) {
  console.error("Upload failed:", res.status);
  return null;
}

const data = await res.json();
return data;


} catch (err) {
console.error("Upload error:", err);
return null;
}
}
