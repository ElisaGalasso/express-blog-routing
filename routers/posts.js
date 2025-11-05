const express = require('express')
const router = express.Router ()
const posts = [
{
    id: 1,
    titolo: 'Ciambellone tradizionale',
    contenuto: 'Un dolce classico, perfetto per la colazione o la merenda',
    immagine: 'images/ciambellone.jpeg',
    tags: ['dolce', 'tradizionale', 'colazione', 'merenda'],
},
{
    id: 2,
    titolo: 'Crecker alla barbabietola',
    contenuto: 'Snack salato e colorato, ideale per aperitivi e merende',
    immagine: 'images/cracker_barbabietola.jpeg',
    tags: ['snack', 'salato', 'aperitivo'],
},
{
    id: 3,
    titolo: 'Pane fritto dolce',
    contenuto: 'Dolce tradizionale, semplice e zuccheroso',
    immagine: 'images/pane_fritto_dolce.jpeg',
    tags: ['dolce', 'semplice', 'veloce'],
},
{
    id: 4,
    titolo: 'Pasta alla barbabietola',
    contenuto: 'Un primo ideale vegetariano, fresco e colorato',
    immagine: 'images/pasta_barbabietola.jpeg',
    tags: ['primo', 'colorato', 'vegetariano'],
},
{
    id: 5,
    titolo: 'Torta paesana',
    contenuto: 'Dolce tradizionale, arricchito di pinoli, cacao, latte e uvetta',
    immagine: 'images/torta_paesana.jpeg',
    tags: ['dolce', 'pinoli', 'cacao', 'uvetta'],
},
]

//index
router.get ('/', (req, res) => {
    //res.send('Show all posts')
    res.json(posts)
})

//show
router.get ('/:id', (req, res) => {
    //res.send('Show the single post')
    const {id} = req.params
    const post = posts.find(item => item.id === parseInt(id))
    res.json(post)
})

//store
router.post ('/', (req, res) => {
    res.send('Create a new post')
})

//update
router.put ('/:id', (req, res) => {
    res.send('Update the entire post')
})

//modify
router.patch ('/:id', (req, res) => {
    res.send('Partial update the post')
})

//destroy
router.delete ('/:id', (req, res) => {
    res.send('Delete the single post')
})

module.exports = router