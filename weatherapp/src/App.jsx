import './App.css'
function App(){
  return(
    <Routes>
      <Route path="/" element={home/}>Home</Route>
      <Route path="/login" element={login/}>login</Route>
      <Route path="/weather" element={weather/}>weather</Route>
    </Routes>
  )
}
export default App;