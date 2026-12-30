import React from "react";

class UserClass extends React.Component {

    constructor(props){
        super(props)

        // creating a state variable in class base component 
        this.state={
            count:0,
            count2:1
        }

    }
  render() {

    // destructuring props
    const {name, location}=this.props;

    // destructuring state variable
    const {count}=this.state;

    return (
      <div className="user-card">
        <h1>Count : {count}</h1>

        {/* IMP_Note :  Never update the state variable directly */}
        {/* // how we update the state variable in class base component  */}
        <button onClick={()=>{
            this.setState({
                count:this.state.count+1
            })
        }}>countIncrese</button>
        <h1>Name : {name}</h1>
        <h3>Location : {location}</h3>
        <h3>Contact : @Sachin_R</h3>
      </div>
    );
  }
}

export default UserClass