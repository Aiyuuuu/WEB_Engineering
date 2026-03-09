import './App.css'

function App() {
  return (
    <div className="signup-container">
      <div className="signup-header">
        <h1>Signup Information</h1>
      </div>
      <div className="tab-container">
        <button className="tab active">Employee</button>
      </div>
      <div className="form-body">
        <div className="form-group">
          <label><span className="icon">👤</span>Portal ID</label>
          <input type="text" placeholder="Enter Portal ID" />
        </div>
        <div className="form-group">
          <label><span className="icon">👤</span>Personnel No</label>
          <input type="text" placeholder="Enter Personnel No" />
        </div>
        <div className="form-group">
          <label><span className="icon">✉</span>Email</label>
          <input type="email" placeholder="Enter Email" />
        </div>
        <div className="form-group">
          <label><span className="icon">✉</span>Alternate Email</label>
          <input type="email" placeholder="Enter Alternate Email" />
        </div>
        <div className="form-group">
          <label><span className="icon">✦</span>Secret Question</label>
          <select>
            <option>Favourite Historical Place ?</option>
            <option>Best Childhood Friend ?</option>
            <option>Name of First Pet ?</option>
            <option>Grandfather's Occupation ?</option>
            <option>Favourite Teacher ?</option>
            <option>Mother's Birthplace ?</option>
          </select>
        </div>

        <div className="form-group">
          <label><span className="icon">◉</span>Secret Question Answer</label>
          <input type="text" placeholder="Enter Answer" />
        </div>

        <div className="submit-container">
          <button className="submit-btn">Submit</button>
        </div>
      </div>
    </div>
  )
}

export default App
