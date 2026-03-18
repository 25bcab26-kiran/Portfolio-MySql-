document.getElementById("sendBtn").addEventListener("click", async () => {

  const name = document.getElementById("name").value.trim()
  const email = document.getElementById("email").value.trim()
  const message = document.getElementById("message").value.trim()

  if (!name || !email || !message) {
    alert("Please fill all fields")
    return
  }

  try {
    const res = await fetch("http://localhost:5000/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, email, message })
    })

    const data = await res.json()
    alert(data.message)

    // clear inputs
    document.getElementById("name").value = ""
    document.getElementById("email").value = ""
    document.getElementById("message").value = ""

  } catch (err) {
    console.error(err)
    alert("Error sending message")
  }

})