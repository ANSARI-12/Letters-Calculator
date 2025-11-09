import {Component} from 'react'
import './index.css'

class LettersCalculator extends Component {
  state = {count: 0}

  handleInputChange = event => {
    if (event.target.value.trim() !== '') {
      this.setState(prevState => ({count: prevState.count + 1}))
    }
  }

  render() {
    const {count} = this.state
    return (
      <div className="app-container">
        <div className="container">
          <div className="img-con">
            <img
              src="https://assets.ccbp.in/frontend/react-js/stop-watch-with-calculator-img.png"
              className="img"
              alt="letters calculator"
            />
          </div>
          <div className="head-con">
            <h1 className="heading">Calculate the Letters you enter</h1>
            <label  for="phase" className="paragraph">Enter the phrase</label>
            <input
              id="phase"
              type="text"
              onChange={this.handleInputChange}
              placeholder="Enter the phrase"
              className="search-input"
            />
            <p className="paragraphCount">No.of letters: {count}</p>
          </div>
        </div>
      </div>
    )
  }
}
export default LettersCalculator
