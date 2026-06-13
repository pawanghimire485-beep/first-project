function App() {
  return (
    <form>
      <h2>User Information Form</h2>

      <input type="text" placeholder="Name" /><br /><br />

      <input type="email" placeholder="Email" /><br /><br />

      <input type="number" placeholder="Age" /><br /><br />

      <label>
        <input type="radio" name="gender" value="Male" /> Male
      </label>

      <label>
        <input type="radio" name="gender" value="Female" /> Female
      </label>

      <label>
        <input type="radio" name="gender" value="Other" /> Other
      </label>

      <br /><br />
      <button type="submit">Submit</button>
    </form>
  );
}

export default App;