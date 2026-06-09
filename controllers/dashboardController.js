const express = require('express')
const dashboardController = require('../controllers/dashboardController')

const router = express.Router()

router.get('/getTotalPopulation', dashboardController.getTotalPopulation)

router.get('/gettopMostPopulatedCountry', dashboardController.gettopMostPopulatedCountry)

router.get('/gettopLeastPopulatedCountry', dashboardController.gettopLeastPopulatedCountry)

router.get('/getTotalNumberOfCountries', dashboardController.getTotalNumberOfCountries)

router.get('/getAvgPopulationOfAllCountries', dashboardController.getAvgPopulationOfAllCountries)

router.get('/getTotalPopulationByContinent', dashboardController.getTotalPopulationByContinent)

router.get('/getCountriesWithPopulationGreaterThanx', dashboardController.getCountriesWithPopulationGreaterThanx)

router.get('/getCountriesWithPopulationLessThanx', dashboardController.getCountriesWithPopulationLessThanx)

router.get('/getPopulationOfSepCountry', dashboardController.getPopulationOfSepCountry)

router.get('/getOfficialLangSpokenCountry', dashboardController.getOfficialLangSpokenCountry)

router.get('/getTotalNoOfLangSpokenWorldwide', dashboardController.getTotalNoOfLangSpokenWorldwide)

router.get('/getTopMostSpokenLangWordwide', dashboardController.getTopMostSpokenLangWordwide)

router.get('/getCountriesGDPPerCapita', dashboardController.getCountriesGDPPerCapita)

router.get('/getAveLifeOfAllCountries', dashboardController.getAveLifeOfAllCountries)

router.get('/getCounteriesHighestLifeExpectancy', dashboardController.getCounteriesHighestLifeExpectancy)

router.get('/getCountriesLowestLifeExpectancy', dashboardController.getCountriesLowestLifeExpectancy)

router.get('/getInfoAboutSpecificCity', dashboardController.getInfoAboutSpecificCity)

router.get('/getLargestCitiesByPopulation', dashboardController.getLargestCitiesByPopulation)

router.get('/getTotalNoOfCitiesInDatabase', dashboardController.getTotalNoOfCitiesInDatabase)


module.exports = router


    
   
   

