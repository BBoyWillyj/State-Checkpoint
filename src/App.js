import React, { Component } from 'react';
import './App.css';

class App extends Component {
  state = {
    Person: {
      fullName: 'Jane Doe',
      bio: 'A software developer who loves building React applications.',
      imgSrc: 'https://via.placeholder.com/150',
      profession: 'Frontend Engineer',
    },
    shows: false,
    elapsedSeconds: 0,
  };

  intervalId = null;

  componentDidMount() {
    this.intervalId = setInterval(() => {
      this.setState((prevState) => ({
        elapsedSeconds: prevState.elapsedSeconds + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.intervalId);
  }

  toggleProfile = () => {
    this.setState((prevState) => ({ shows: !prevState.shows }));
  };

  render() {
    const { Person, shows, elapsedSeconds } = this.state;

    return (
      <div className="App">
        <header className="App-header">
          <h1>Person Profile</h1>
          <button onClick={this.toggleProfile}>
            {shows ? 'Hide Profile' : 'Show Profile'}
          </button>
          <p>Component mounted: {elapsedSeconds} second{elapsedSeconds !== 1 ? 's' : ''} ago</p>
          {shows && (
            <div className="profile-card">
              <img src={Person.imgSrc} alt={Person.fullName} />
              <h2>{Person.fullName}</h2>
              <p>{Person.bio}</p>
              <p>
                <strong>Profession:</strong> {Person.profession}
              </p>
            </div>
          )}
        </header>
      </div>
    );
  }
}

export default App;
