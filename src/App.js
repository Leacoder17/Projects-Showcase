import {Component} from 'react'
import './App.css'

const categoriesList = [
  {id: 'ALL', displayText: 'All'},
  {id: 'STATIC', displayText: 'Static'},
  {id: 'RESPONSIVE', displayText: 'Responsive'},
  {id: 'DYNAMIC', displayText: 'Dynamic'},
  {id: 'REACT', displayText: 'React'},
]

// Replace your code here
class App extends Component {
  state = {
    optionId: categoriesList[0].id,
    newData: [],
    isloading: true,
    apiError: false,
  }

  componentDidMount() {
    this.getImage()
  }

  changeId = event => {
    const {optionId, isloading} = this.state
    this.setState(
      {optionId: event.target.value, isloading: true},
      this.getImage, // Callback after state update
    )
  }

  getImage = async () => {
    const {optionId, newData, isloading, apiError} = this.state

    const response = await fetch(
      `https://apis.ccbp.in/ps/projects?category=${optionId}`,
    )
    if (!response.ok) {
      this.setState({apiError: true})
    } else {
      this.setState({apiError: false})
    }

    const data = await response.json()
    const uppdatedData = data.projects
    this.setState({newData: uppdatedData, isloading: false})
    console.log(response.statusCode)

    console.log(data)
    console.log(uppdatedData)
  }

  render() {
    const {optionId, newData, isloading, apiError} = this.state
    console.log(optionId)
    console.log(newData)
    return (
      <div>
        <nav className="headingHeader">
          <img
            src="https://assets.ccbp.in/frontend/react-js/projects-showcase/website-logo-img.png"
            alt="website logo"
          />
        </nav>
        {apiError ? (
          <div>
            <h1>Oops! Something Went Wrong</h1>
            <p>We cannot seem to find the page you are looking for</p>
            <img
              src="https://assets.ccbp.in/frontend/react-js/projects-showcase/failure-img.png"
              alt="failure view"
            />
            <button type="button" onClick={this.getImage}>
              Retry
            </button>
          </div>
        ) : (
          <div>
            <select value={optionId} onChange={this.changeId}>
              {categoriesList.map(each => (
                <option key={each.displayText} value={each.id}>
                  {each.displayText}
                </option>
              ))}
            </select>
            {isloading ? (
              <div data-testid="loader">
                <div>Loading...</div>
              </div>
            ) : (
              <div>
                <ul>
                  {newData.map(each => (
                    <li key={each.id}>
                      <div>
                        <img src={each.image_url} alt={each.name} />
                        <p>{each.name}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    )
  }
}

export default App
