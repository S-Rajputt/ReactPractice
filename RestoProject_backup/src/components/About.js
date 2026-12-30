import User from "./User";
import UserClass from "./UserClass";

const About = () => {
  return (
    <div>
      <h1>About us page</h1>
      <h2>I'm learing a router on the different pages..!</h2>
      {/* <User name={"Sachin from (function)"} location={"Pune (function)"}/> */}
      <UserClass name={"Sachin from (class)"} location={"Pune (class)"}/>
    </div>
  );
};

export default About;