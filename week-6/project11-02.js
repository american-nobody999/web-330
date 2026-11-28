"use strict";
/*    JavaScript 7th Edition
      Chapter 11
      Project 11-02

      Project to city and state information from a provided postal code
      Author:  Leslie Brockman
      Date:   2026-11-28

      Filename: project11-02.js
*/

let postalCode = document.getElementById("postalCode");
let place = document.getElementById("place");
let region = document.getElementById("region");
let country = document.getElementById("country");

// Event handler for when the postal code input loses focus. Performs a lookup for city and state information based on the postal code. Included the check to skip the fetch if the postal code is empty.
postalCode.onblur = function() {
   const codeValue = postalCode.value;
   const countryValue = country.value;

   place.value = "";
   region.value = "";

   if (!codeValue) {
      return;
   }
//http NOT https
  return fetch(`http://api.zippopotam.us/${encodeURIComponent(countryValue)}/${encodeURIComponent(codeValue)}`)
      .then(response => {
         if (!response.ok) {
            throw new Error(`Postal code lookup failed (${response.status})`);
         }
         return response.json();
      })
      .then(json => {
         place.value = json.places[0]["place name"];
         region.value = json.places[0]["state abbreviation"];
      })
      .catch(error => console.log(String(error)));
};



//encodeURIComponent() is used to encode the country and postal code values in the URL to ensure special characters are properly handled.
// The fetch() function is used to make an HTTP request to the Zippopotam.us API with the encoded country and postal code values.
//Empty postal codes: Currently, leaving the field empty still triggers a request.-- so we added a check to skip the fetch if the postal code is empty. I can't leave it, it bothers me.
// Example:
// if (!codeValue) {
//    return;
// }
