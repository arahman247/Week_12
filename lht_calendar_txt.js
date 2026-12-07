"use strict";

/*
   New Perspectives on HTML5 and CSS3, 8th Edition
   Tutorial 10
   Tutorial Case

   Author: Atiqur Rahman
   Date:  11/30/2026

   Filename:   lht_calendar.js  

   Function List:
   createCalendar(calDate)
      Creates the calendar table for the month specified in the
      calDate parameter. The current date is highlighted in 
      the table.

   calCaption(calDate)
      Writes the caption of the calendar table

   calWeekdayRow()
      Writes the weekday title rows in the calendar table

   daysInMonth(calDate)
      Returns the number of days in the month from calDate

   calDays(calDate)
      Writes the daily rows in the calendar table, highlighting calDate
	
*/

/* Set the date displayed in the calendar */
let thisDay = new Date("September 30, 2026");

/* Write the calendar to the element with id calendar */
document.getElementById("calendar").innerHTML = createCalendar(thisDay);

/* Function to genarate the calendar table */
function createCalendar(calDate){
   let calendarHTML = "<table id='calendar_table'>";
   calendarHTML += calCaption(calDate);
   calendarHTML += "</table>";
   return calendarHTML;
}

/* Function to genarate the calendar caption */
function calCaption(calDate){
   // monthName array contaion the list of the month name
   let monthName = ["January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"];

  // Determine the current month
  let thisMonth = calDate.getMonth();

  // Determine the current year
  let thisYear = calDate.thisYear();

  // Write the caption
  return "<caption>" + monthName[thisMonth] + " " + thisYear + "</caption>";
}
