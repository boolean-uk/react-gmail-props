import './styles/Search.css'

function Search(props) {
    const handleChange = (event) => {
    props.getSearchEmails(event.target.value)
  }
  return (
    <div className="search">
          <input className="search-bar" placeholder="Search mail" onChange={handleChange}/>
    </div>
  )
}

export default Search