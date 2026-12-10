
    const managerUsername = "manager";
    const managerPassword = "securepassword";

    document.getElementById("action").addEventListener("submitManager", function (e) {
      e.preventDefault();

      const managerUser = document.getElementById('managerUser').value;
      const managerPass = document.getElementById('manangerPass').value;

      if (managerUser == managerUsername && managerPass == managerPassword) {
        // Credentials match — redirect to the admin page
        window.location.href = "index.html";
      } 
      else{
        alert("Incorrect username or password");
      }
    });


