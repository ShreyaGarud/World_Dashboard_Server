//1. to get the total world population
const getTotalPopulation = (req, res) => {
    try {

    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// 2. to get top 10 most populated country
const gettopMostPopulatedCountry = (req, res) => {
    try {

    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// 3. to get thr top 10 least populated countries
const gettopLeastPopulatedCountry = (req, res) => {
    try {

    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// 4. to get total number of countries in the database
const getTotalNumberOfCountries = (req, res) => {
    try {

    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }

}

// 5.to get the averegage population of all countries
const getAvgPopulationOfAllCountries = (req, res) => {
    try {

    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// 6. to get the total population by continent
const getTotalPopulationByContinent = (req, res) => {
    try {

    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// 7. to get countries with a population grater than a specified value (repalce X with a number)
const getCountriesWithPopulationGreaterThanx = (req, res) => {
    try {

    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// 8. to get countries with a population less than a specified value (repalce X with a number)
const getCountriesWithPopulationLessThanx = (req, res) => {
    try {

    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// 9. to get the population of a specific country (repalce 'CountryName' with actul name)
const getPopulationOfSepCountry = (req, res) => {
    try {

    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// 10. to get the official languges spoken in a country (replace 'CountryName' with actul name)
const getOfficialLangSpokenCountry = (req, res) => {
    try {

    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// 11. to get the total number of languages spoken worldwide
const getTotalNoOfLangSpokenWorldwide = (req, res) => {
    try {

    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// 12. to get the top 10 most spoken languages worldwide
const getTopMostSpokenLangWordwide = (req, res) => {
    try {

    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// 13. to get countries and their respective GDP per capita (if GDP is stored in GNP field)
const getCountriesGDPPerCapita = (req, res) => {
    try {

    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// 14. to get the average life expectancy of all countries
const getAveLifeOfAllCountries = (req, res) => {
    try {

    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

//  15. to get the countries with the highest life expectancy
const getCounteriesHighestLifeExpectancy = (req, res) => {
    try {

    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// 16. to get the countries with the lowest life expectancy
const getCountriesLowestLifeExpectancy = (req, res) => {
    try {

    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// 17. to get information about a specific city (replace 'CityName' with actul name)
const getInfoAboutSpecificCity = (req, res) => {
    try {

    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// 18. to get the largest cities by population
const getLargestCitiesByPopulation = (req, res) => {
    try {

    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}

// 19. to get the total number of cities in the database
const getTotalNoOfCitiesInDatabase = (req, res) => {
    try {

    } catch (error) {
        res.status(500).send({ msg: "Server Error" })
    }
}


module.exports = {
    getTotalPopulation,
    gettopMostPopulatedCountry,
    gettopLeastPopulatedCountry,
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
