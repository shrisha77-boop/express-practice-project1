const express=require('express');
const app=express();
const path=require('path');
const fs=require('fs');

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,'public')));
app.set('view engine','ejs')

app.get('/',function(req,res){
    fs.readdir(`./files`,function(err,files)
    {
        res.render("index", { files: files });
    })
    
});

 app.get('/files/:filename',function(req,res){
    fs.readFile(`./files/${req.params.filename}`,"utf-8",function(err,filedata)
    {
        console.log(filedata);
        res.render('show',{filename: req.params.filename, filedata:filedata});
        
    })
    
}); 
  app.post('/create', function(req,res){
    console.log(req.body);   
    
    fs.writeFile(
        `./files/${req.body.title}.txt`,
        req.body.details,
        function(err){
            if (err) {
                console.log(err);
                return res.send("Error saving file");
            }
            res.redirect("/");
        }
    );
});      

    


app.listen(3000,function(){
console.log("running");
});