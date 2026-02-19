function boil(callback)
{
    console.log("1️⃣Boil the water");
    callback();
}
function addMaggie(callback)
{
    console.log("2️⃣Add the maggie");
    callback();
}
function addMasala(callback)
{
    console.log("3️⃣Add the masala");
    callback();
}
function serve(lastStep)
{
    console.log("4️⃣Serve hot maggie");
    lastStep();
}

