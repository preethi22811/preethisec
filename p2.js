// todo.js

$(document).ready(function () {
  
  // Add new task
  $("#addTask").click(function () {
    let task = $("#taskInput").val().trim();
    if (task !== "") {
      $("#taskList").append(`
        <li>${task}
          <button class="done">Complete</button>
          <button class="delete">Delete</button>
        </li>
      `);
      $("#taskInput").val(""); // Clear input
    }
  });

  // Mark as complete
  $("#taskList").on("click", ".done", function () {
    $(this).parent().css("background-color", "yellow");
  });

  // Delete task
  $("#taskList").on("click", ".delete", function () {
    $(this).parent().remove();
  });

});
