/*let api=fetch("https://api.github.com/users")
.then(res=>res.json())
.then(data=>console.log(data))
.catch(err=>console.log(err));*/
// console.log(api);

/********************  async await    *************/

let asyncApi = async ()=>
    {
        try
        {
           /* let api=fetch("https://api.github.com/users");
            //let res=await api;
            // console.log(res);
            let jsonFormat=api.json();
            // console.log(jsonFormat);
            let data = await jsonFormat;
            console.log(data);*/

            let api = await fetch("https://api.github.com/users");
            let data = await api.json();
            console.log(data);            
        }
        catch(err)
        {
            console.log(err);
        }
        finally
        {
            console.log("**********************");
        }
    }
asyncApi();