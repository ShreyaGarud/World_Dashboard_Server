const connection = require('../config/db')

//1. to get the total world population
async function getTotalPopulation  (req, res) {
    try {
        const q1 = "select sum(Population) as tPopulation from country;"
        // const [resultDB] = await connection.execute("select sum(Population) as tPopulation from country;")
        // console.log(resultDB[0])
        
        await connection.execute(q1,(err,result)=>{
            if(err){
                console.log(err)
                res.status(400).send({msg:"database error"})
            }else{
                console.log(result[0])
        const tpoplation  = result[0].tPopulation

        res.status(200).send({tpoplation:tpoplation, success:true})

            }
        })  
    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// 2. to get top 10 most populated country
async function getTopMostPopulatedCountry (req, res) {
    try {
        const q3 = "select Name, Population from country order by Population desc limit 10;"
        await connection.execute(q3, (err,result)=>{
            if(err){
                res.status(400).send({msg:"Database error"})
            }else{
                res.status(200).send({success:true,countries:result})
            }
        })
        }
     catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// 3. to get thr top 10 least populated countries
async function getTopLeastPopulatedCountry (req, res) {
    try {
        const q4 = "select Name, Population from country order by Population asc limit 10;"
        await connection.execute(q4, (err,result)=>{
            if(err){
                res.status(400).send({msg:"Database error"})
            }else{
                res.status(200).send({success:true,countries:result})
            }
        })
    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// 4. to get total number of countries in the database
async function getTotalNumberOfCountries (req, res) {
    try {
        const q2 = "select count(*) as cCount from country"
        
        await connection.execute(q2, (err,result)=>{
            if(err){
                res.status(400).send({msg:"Databse error"})
            }else{
                console.log(result[0])
                res.status(200).send({success:true,countryCount:result[0].cCount})
            }
        })

    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }

}

// 5.to get the averegage population of all countries
async function getAvgPopulationOfAllCountries (req, res) {
    try {
        const q5 = "select avg(Population) as averagePopulation from country;"
        await connection.execute(q5, (err,result)=>{
            if(err){
                res.status(400).send({msg:"Database error"})
            }else{
                res.status(200).send({success:true, averagePopulation:result[0].averagePopulation})
            }
        })
    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// 6. to get the total population by continent
async function getTotalPopulationByContinent (req, res) {
    try {
        const q6 = "select Continent, sum(Population) as totalPopulation from country group by Continent;"
        await connection.execute(q6, (err,result)=>{
            if(err){
                res.status(400).send({msg:"Database error"})
            }else{
                res.status(200).send({success:true, continents:result})
            }
        })
    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// 7. to get countries with a population grater than a specified value (repalce X with a number)
async function getCountriesWithPopulationGreaterThanx(req, res) {
    try {
        const x = req.query.x;

        const q7 ="select Name, Population from country where Population > ? order by Population desc";

        connection.query(q7, [x], (err, result) => {
            if (err) {
                return res.status(400).send({success: false, msg: "Database Error"});
            }

            res.status(200).send({success: true, countries: result });
        });

    } catch (error) {
        console.log(error);
        res.status(500).send({ msg: "Server Error" });
    }
}

// 8. to get countries with a population less than a specified value (repalce X with a number)
function getCountriesWithPopulationLessThanx (req, res) {
    try {
        const x = req.query.x;
        const q8 = "select Name, Population from country where Population < ? order by Population asc";
        connection.query(q8, [x], (err, result) => {
            if (err) {
                return res.status(400).send({success: false, msg: "Database Error"});
            }
            res.status(200).send({success: true, countries: result });
        });
    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// 9. to get the population of a specific country (repalce 'CountryName' with actul name)
async function getPopulationOfSepCountry (req, res) {
    try {
        const countryName = req.query.countryName;
        const q9 = "select Name, Population from country where Name = ?";
         connection.query(q9, [countryName], (err, result) => {
            if (err) {
                      console.log("DB ERROR:", err);
                return res.status(400).send({success: false, msg: "Database Error"});
            }
            res.status(200).send({success: true, countries: result });
        });
    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// 10. to get the official languges spoken in a country (replace 'CountryName' with actul name)
function getOfficialLangSpokenCountry (req, res) {
    try {
        const countryName = req.query.countryName;
        const q10 = "select cl.Language from countrylanguage cl join country c on cl.countryCode = c.Code where c.Name = ?";
        connection.query(q10, [countryName], (err, result) => {
            if (err) {
                console.log("DB ERROR:", err);
                return res.status(400).send({success: false, msg: "Database Error"});
            }
            res.status(200).send({success: true, languages: result });
        });
    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// 11. to get the total number of languages spoken worldwide
async function getTotalNoOfLangSpokenWorldwide (req, res) {
    try {
        const q11 = "select count(distinct language) as totallanguages from countrylanguage"

        connection.execute(q11,(err,result) =>{
          if(err){
            res.status(400).send({msg:"Query Failed",error:err.message})
          }
            const totallanguages = result[0].totallanguages
            res.status(200).send({totallanguages,success:true})
        })
    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// 12. to get the top 10 most spoken languages worldwide
async function getTopMostSpokenLangWordwide (req, res) {
     try {
      const q12 = `select language, count(*) as countrycount from countrylanguage group by language
                  order by countrycount desc limit 10;`

      connection.execute(q12,(err,result) => {
        if(err){
          res.status(400).send({msg:"Query Failes",error: err.message})
        }
        res.status(200).send({data: result,success: true})
      })
    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// 13. to get countries and their respective GDP per capita (if GDP is stored in GNP field)
async function getCountriesGDPPerCapita (req, res) {
     try {
      const q13 = `select name,gnp / population as gdppercapita from country where population > 0
                    order by gdppercapita desc;`
      
   connection.execute(q13,(err,result) => {
    if(err){
      res.status(400).send({msg:"Query Failed",error: err.message})
    }
    res.status(200).send({data: result,success: true})
   })
    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// 14. to get the average life expectancy of all countries
async function getAveLifeOfAllCountries (req, res) {
    try {
        const q14 = "select avg(lifeexpectancy) as averagelifeexpectancy from country";

        await connection.execute(q14,(err,result) => {
            if(err){
              res.status(400).send({msg:"Query Failed",error: err.message})
            }

            const averagelifeexpectancy = result[0].averagelifeexpectancy

            res.status(200).send({averagelifeexpectancy,success: true})
        })
    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

//  15. to get the countries with the highest life expectancy
async function getCounteriesHighestLifeExpectancy (req, res) {
     try {
    const q15 = "select name, lifeexpectancy from country order by lifeexpectancy desc limit 10";

    await connection.execute(q15,(err,result) => {
        if(err){
          res.status(400).send({msg:"Query Failed",error: err.message})
        }
        res.status(200).send({data:result,success: true})
    })
    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// 16. to get the countries with the lowest life expectancy
async function getCountriesLowestLifeExpectancy (req, res) {
    try {
        const q16 = "select name, lifeexpectancy from country order by lifeexpectancy asc limit 10";

        await connection.execute(q16,(err,result) => {
            if(err){
              res.status(400).send({msg:"Query Failed",error: err.message})
            }
            res.status(200).send({data:result,success: true})
        })
    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// 17. to get information about a specific city (replace 'CityName' with actul name)
async function getInfoAboutSpecificCity(req, res) {
    try {
        const cityName = req.params.cityName;

        const q17 = "SELECT * FROM city WHERE Name = ?";

        const [result] = await connection.promise().execute(q17, [cityName]);

        if (result.length === 0) {
            return res.status(404).send({
                success: false,
                msg: "City not found"
            });
        }

        res.status(200).send({
            success: true,
            data: result
        });

    } catch (error) {
        res.status(500).send({
            success: false,
            msg: "Server Error",
            error: error.message
        });
    }
}

// 18. to get the largest cities by population
async function getLargestCitiesByPopulation (req, res) {
    try {
        const q18 = "select Name, Population from city order by Population desc limit 10";

        connection.execute(q18,(err,result) => {
          if(err){
            res.status(400).send({msg:"Query Failed",error: err.message})
          }
          res.status(200).send({data:result,success: true})
        })
    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// 19. to get the total number of cities in the database
async function getTotalNoOfCitiesInDatabase (req, res) {
   try {
        const q19 = "SELECT COUNT(*) AS TotalCities FROM city";

        connection.execute(q19,(err,result) => {
          if(err){
            res.status(400).send({msg:"Query Failed",error: err.message})
          }
          const totalCities = result[0].TotalCities
          res.status(200).send({totalCities,success: true})
        })
    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}


module.exports = {
    getTotalPopulation,
    getTopMostPopulatedCountry,
    getTopLeastPopulatedCountry,
    getTotalNumberOfCountries,
    getAvgPopulationOfAllCountries,
    getTotalPopulationByContinent,
    getCountriesWithPopulationGreaterThanx,
    getCountriesWithPopulationLessThanx,
    getPopulationOfSepCountry,
    getOfficialLangSpokenCountry,
    getTotalNoOfLangSpokenWorldwide,
    getTopMostSpokenLangWordwide,
    getCountriesGDPPerCapita,
    getAveLifeOfAllCountries,
    getCounteriesHighestLifeExpectancy,
    getCountriesLowestLifeExpectancy,
    getInfoAboutSpecificCity,
    getLargestCitiesByPopulation,
    getTotalNoOfCitiesInDatabase
}



    
   
   

