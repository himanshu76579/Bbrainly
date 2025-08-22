/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",       // All components
   
  ],
    theme: {
      extend: {
        colors:{
          gray:{
            50:"rgba(0,0,0,0.5)",
   100:"#eeeeef",
   200:"#e6e9ed",
   600:"#95989c"
          },
           purple:{
            300:"#e0e7fe",
            500:"#3e38a7",
            600:"#5046e4"
           }
        }
      },
    },
    plugins: [],
  }

  
  