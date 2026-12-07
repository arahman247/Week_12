
"use strict";

/*
   New Perspectives on HTML5 and CSS3, 8th Edition
   Tutorial 10
   Tutorial Case

   Author: Atiqur Rahman
   Date: 11/30/2026

   Filename: lht_calendar.js

   Function List:
   createCalendar(calDate)
      Creates the calendar table for the month specified in the
      calDate parameter. The current date is highlighted in
      the table.

   calCaption(calDate)
      Writes the caption of the calendar table.

   calWeekdayRow()
      Writes the weekday title rows in the calendar table.

   daysInMonth(calDate)
      Returns the number of days in the month from calDate.

   calDays(calDate)
      Writes the daily rows in the calendar table, highlighting calDate.
*/

/* Set the date displayed in the calendar */
//let thisDay = new Date(2026, 8, 30);
let thisDay = new Date();


/* Write the calendar to the element with id calendar */
document.getElementById("calendar").innerHTML = createCalendar(thisDay);

/* Function to generate the calendar table */
function createCalendar(calDate) {
   let calendarHTML = "<table id='calendar_table'>";
   calendarHTML += calCaption(calDate);
   calendarHTML += calWeekdayRow();
   calendarHTML += calDays(calDate);
   calendarHTML += "</table>";

   return calendarHTML;
}

/* Function to generate the calendar caption */
function calCaption(calDate) {

   // Month name array
   let monthName = ["January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"];

   // Determine the current month
   let thisMonth = calDate.getMonth();

   // Determine the current year
   let thisYear = calDate.getFullYear();

   // Write the caption
   return "<caption>" + monthName[thisMonth] + " " + thisYear + "</caption>";
}

/* Function to write a table row of weekday abbreviations */
function calWeekdayRow() {

   // Array of weekday abbreviations
   let dayName = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
   let rowHTML = "<tr>";

   // Loop through the dayName array
   for (let i = 0; i < dayName.length; i++) {
      rowHTML += "<th class='calendar_weekdays'>" + dayName[i] + "</th>";
   }

   rowHTML += "</tr>";

   return rowHTML;
}

/* Function to calculate the number of days in the month */
function daysInMonth(calDate) {

   // Array of days in each month
   var dayCount = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

   // Extract the four-digit year and month value
   var thisYear = calDate.getFullYear();
   var thisMonth = calDate.getMonth();

   // Revise the days in February for leap years
   if (thisYear % 4 === 0) {
      if ((thisYear % 100 !== 0) || (thisYear % 400 === 0)) {
         dayCount[1] = 29;
      }
   }

   // Return the number of days for the current month
   return dayCount[thisMonth];
}

/* Function to write table rows for each day of the month */
function calDays(calDate) {

   // Determine the starting day of the month
   var day = new Date(calDate.getFullYear(), calDate.getMonth(), 1);
   var weekDay = day.getDay();

   // Write blank cells preceding the starting day
   var htmlCode = "<tr>";

   for (var i = 0; i < weekDay; i++) {
      htmlCode += "<td></td>";
   }

   // Write cells for each day of the month
   var totalDays = daysInMonth(calDate);

   var highlightDay = calDate.getDate();

   for (var i = 1; i <= totalDays; i++) {
      day.setDate(i);
      weekDay = day.getDay();

      // Start a new row on Sunday, except for the first day
      if (weekDay === 0 && i !== 1) {
         htmlCode += "<tr>";
      }

      // Highlight the selected date
      if (i === highlightDay) {
         htmlCode += "<td class='calendar_dates' id='calendar_today'>" + i + dayEvent[i] + "</td>";
      } else {
         htmlCode += "<td class='calendar_dates'>" + i + dayEvent[i] + "</td>";
      }

      // Close the row on Saturday or the last day of the month
      if (weekDay === 6 || i === totalDays) {
         htmlCode += "</tr>";
      }
   }

   return htmlCode;
}
