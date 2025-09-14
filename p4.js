// script.js

$(document).ready(function () {

  // Single click event
  $("#btn").click(function () {
    $("h2").text("Button Clicked!");
    $("h3").text("Button Clicked! Duplicate");
    $(".temp").css("background-color", "yellow");
    $("p").css("font-weight", "bold");
  });

  // Append and prepend items
  $("#add").click(function () {
    $("#list").append("<li>New Item appended from script</li>");
  });

  $("#addf").click(function () {
    $("#list").prepend("<li>New Item prepended from script</li>");
  });

  $("#remove").click(function () {
    $("#list li:first").remove();
  });

  // Input keydown event
  $("#myInput").keydown(function () {
    let val = $("#myInput").val();
    $("#output").text(val);
  });

  // Double click event
  $("#btn").dblclick(function () {
    $("h2").text("Button Clicked Twice!");
    $("h3").text("Button Clicked! Twice Duplicate");
    $(".temp").css("background-color", "orange");
    $("p").css("font-weight", "calibri");
  });

  // Hover event
  $("#btn").hover(function () {
    $("h2").text("Button Clicked but Hovered!");
    $("h3").text("Button and Hovered! Duplicate");
    $(".temp").css("background-color", "cyan");
    $("p").css("font-weight", "italic");
  });

});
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
