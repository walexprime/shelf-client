import Welcome from "./component/welcome";
import Profile from "./component/profile";
import Student from "./component/Student";
const App =  () => {

  const name ="Awwal"
  return(
    <div>
      <Student/>
       <Profile/>
       <Welcome/>
          
     
      <h1>
        Hello, {name}
      </h1>
      <p>
        I am learning React.
      </p>
      {/*component: this is resuable, indepemdent part of a userinterface, can be navbar, Header,Footer, Button, Loginfprm, ProductCard, stundent */}

      {/*Why do we use componenst?
      Reusability: a compounent can be created once and use multiple times.
      Organization:componenet divide a large application into smaller, manageable parts.
      Maintainability: when a component needs to be updated, developers cam make change to that componenet without rewriting the entire application.
      Readability: component makes code easier to understand becuse each part of the interface has its own structure.
      */}
    </div>

  )
} 

export default App;