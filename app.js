const express = require("express");
const routes = require('./pokedex-status.cjs') 
const app = express();

// get the port from env variable
const PORT = process.env.PORT || 5001;

app.use(express.static("dist"));
// app.get('/version', (req, res) => {
//   res.send('4')
// })
for (const [path, route] of Object.entries(routes)) {
  app.get(path, (req, res) => {
    res.status(route.status).type('text').send(route.body)
  })
}
app.get('/pokemon/:name', (req, res) => {
  res.sendFile('index.html', { root: 'dist' })
})
// app.get('/health', (req, res) => {
//   res.send('ok')
// })

app.listen(PORT, () => {
  console.log(`server started on port ${PORT}`)
})
