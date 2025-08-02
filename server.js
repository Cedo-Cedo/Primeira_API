import express from 'express'

const app = express()

app.use(express.json())

const user = []

app.post('/cutuvelo', (req, res) => {

    user.push(req.body)
    
    res.send('vai toma no cu')

})





app.get('/cutuvelo', (req, res) => {

    res.json(user)


})

app.listen(3000);

