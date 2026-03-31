$(document).ready(function(){

  $("button").click(function(){
    console.log("Button clicked!");
  });

  $("#hideBtn").click(function(){
    $("#demo").hide();
  });

  $("#showBtn").click(function(){
    $("#demo").show();
  });

  // Tooltip
  $('[data-bs-toggle="tooltip"]').tooltip();

  // Popover
  $('[data-bs-toggle="popover"]').popover();

});