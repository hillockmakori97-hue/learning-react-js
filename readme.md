**INTRODUCTION TO REACT** 
-> Only 3 technologies run in the browser:
1.HTML -> structure: provides structure -> defines what appears on a webpage 
2.CSS -> presentation: provide styling -> define appearance
3.JS -> behaviour : defines what happens when users interact with the webpage   

*DOM* 
-> Document Object Model
-> Is a representation of a HTML document that the browser creates when parsing through html 
-> The DOM is how the browser organizes HTMl elements into objects that JS can access , read and modify 

*why does DOM exist?*
-> It allows JS to interact with HTML elements -> access , read or modify them 

*Accessing the DOM with JS*
1.Selecting elements
2. Change Content
2. Change styles 
4. Create elements 
5. Removing elements 

*DOM Manipulation*
-> using JS to change the DOM -> select elements , changing text, chnaging attributes , 


*REACT*
-> A JS library used to build UIs by organizing them into reusable components and manages changing data more predictably
-> React doesnt replace JS or the DOM 
-> It builds on JS and manages DOM updates on your behalf 

*Vite* -> provides the develpment tools to build a React application 
-> it provides a development server, fast development updates (hmr), production build
*npm* -> node package manager -> manages the packages the project needs 

*setting up a react project with vite*
npm create vite@latest my-react 


*HMR*
-> Hot module replacement -> a development feature that allows changed content / modules in an application to be updated in the browser without requiring a full page reload

*Understanding React Project Structure*
1.public -> contains static files that should be served directly
2.src -> short for source -> this is where most of our application code lives
3.src/assets -> folder for assets we import into our application
4.src/App.css -> css file for App.jsx
5.src.App.jsx -> contains our main App component -> it is where we start describing the main UI
6.src/index.css  ->global styles
7.src/main.jsx  -> entry point of a react application -> it cnnects React to the HTML document
8.index.html -> this is the only hTMl document -> it is served when the browser initially loads
9.package.json -> describes your application , has dependencies and scripts
10.package-lock.json -> contains locked dependency versions

/public
    logo.png

<img src="/logo.png">

/assets
   -> logo.png

   import logo from './assets/logo.png' 

*dependencies*
-> packages needed by an application

*properties of react*
1. Component based architecture
2. State driven 
3. Declarative
4. Has one way data flow -> from parent to child 
5. Uses JSX -> HTML like code inside JS

*Understanding State in React*
-> State :represents information currently held by an application / info needed to be remembered by an application
*state vs UI* 
-> state : the underlying info
-> UI : how we display that info to the user


*useState*
-> A react hook that allows a functional componenent to have and manage state 
-> A hook is a special function provided by React that lets a component use React features
-> Hook describes the idea of connecting into React's functinality


*useState syntax*
const [current_state, setterFunction] = useState(initial value)

current state -> current value being held
setter function -> a function used to manage and update current state
