/* ASSIGNMENT 08 */

/* CHAPTER 41 - 51 */

//NOTE:part 01 is already done in previous assigninment

// PART 02

// function showMessage(message) {
//       alert(message);
//     }

// PART 03
 
// function deleteRow(button) {
//   var row = button.parentNode.parentNode;
//   row.parentNode.removeChild(row);
// }

// PART 04

//  function changeImage() {
//       document.getElementById("myImage").src = "https://static.vecteezy.com/system/resources/thumbnails/036/324/708/small/ai-generated-picture-of-a-tiger-walking-in-the-forest-photo.jpg";
//     }

//     function resetImage() {
//       document.getElementById("myImage").src = "https://images.pexels.com/photos/1054655/pexels-photo-1054655.jpeg?cs=srgb&dl=pexels-hsapir-1054655.jpg&fm=jpg";
//     }

// PART 05

//  var count = 0;
//     function increase() {
//       count++;
//       document.getElementById("counter").innerText = count;
//     }
//     function decrease() {
//       count--;
//       document.getElementById("counter").innerText = count;
//     }

// PART 06

//  function showData(event) {
//       event.preventDefault(); 

//       var name = document.getElementById("name").value;

//       var email = document.getElementById("email").value;

//       var password = document.getElementById("password").value;


//       document.getElementById("displayName").innerText = name;

//       document.getElementById("displayEmail").innerText = email;

//       document.getElementById("displayPassword").innerText = password;

//     }


// PART 07

    // function toggleText() {
    //   var moreText = document.getElementById("moreText");
    //   var btn = document.getElementById("readMoreBtn");

    //   if (moreText.style.display === "none") {
    //     moreText.style.display = "inline";
    //     btn.innerText = "Read Less";
    //   } else {
    //     moreText.style.display = "none";
    //     btn.innerText = "Read More";
    //   }
    // }


// PART  08

 let students = [];

    function addStudent(event) {
      event.preventDefault();

      let name = document.getElementById("name").value;
      let cls = document.getElementById("class").value;

      students.push({ name: name, class: cls });

      document.getElementById("studentForm").reset();
      displayStudents();
    }

    function displayStudents() {
      let table = document.getElementById("studentTable");
      table.innerHTML = `
        <tr>
          <th>Name</th>
          <th>Class</th>
          <th>Actions</th>
        </tr>
      `;

      students.forEach((student, index) => {
        let row = table.insertRow();
        row.insertCell(0).innerText = student.name;
        row.insertCell(1).innerText = student.class;
        row.insertCell(2).innerHTML = `
          <button onclick="editStudent(${index})">Edit</button>
          <button onclick="deleteStudent(${index})">Delete</button>
        `;
      });
  function deleteStudent(index) {
      students.splice(index, 1);
      displayStudents();
    }

    function editStudent(index) {
      document.getElementById("editFormDiv").style.display = "block";
      document.getElementById("editName").value = students[index].name;
      document.getElementById("editClass").value = students[index].class;
      document.getElementById("editIndex").value = index;
    }

    function updateStudent(event) {
      event.preventDefault();

      let index = document.getElementById("editIndex").value;
      students[index].name = document.getElementById("editName").value;
      students[index].class = document.getElementById("editClass").value;

      document.getElementById("editFormDiv").style.display = "none";
      displayStudents();
    };
