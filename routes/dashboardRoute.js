
const express = require('express')
const dashboardController = require('../controllers/dashboardController')

const router = express.Router()

router.get('/getTotalPopulation', dashboardController.getTotalPopulation)
// http://localhost:5004/dashboard/getTotalPopulation

router.get('/getTopMostPopulatedCountry', dashboardController.getTopMostPopulatedCountry)
// http://localhost:5004/dashboard/getTopMostPopulatedCountry

router.get('/getTopLeastPopulatedCountry', dashboardController.getTopLeastPopulatedCountry)
// http://localhost:5004/dashboard/getTopLeastPopulatedCountry

router.get('/getTotalNumberOfCountries', dashboardController.getTotalNumberOfCountries)
// http://localhost:5004/dashboard/getTotalNumberOfCountries

router.get('/getAvgPopulationOfAllCountries', dashboardController.getAvgPopulationOfAllCountries)
// http://localhost:5004/dashboard/getAvgPopulationOfAllCountries

router.get('/getTotalPopulationByContinent', dashboardController.getTotalPopulationByContinent)
// http://localhost:5004/dashboard/getTotalPopulationByContinent

router.get('/getCountriesWithPopulationGreaterThanx', dashboardController.getCountriesWithPopulationGreaterThanx)
// http://localhost:5004/dashboard/getCountriesWithPopulationGreaterThanx?x=1000000

router.get('/getCountriesWithPopulationLessThanx', dashboardController.getCountriesWithPopulationLessThanx)
// http://localhost:5004/dashboard/getCountriesWithPopulationLessThanx?x=100000000

router.get('/getPopulationOfSepCountry', dashboardController.getPopulationOfSepCountry)
// http://localhost:5004/dashboard/getPopulationOfSepCountry?countryName=India

router.get('/getOfficialLangSpokenCountry', dashboardController.getOfficialLangSpokenCountry)
// http://localhost:5004/dashboard/getOfficialLangSpokenCountry?countryName=India

router.get('/getTotalNoOfLangSpokenWorldwide', dashboardController.getTotalNoOfLangSpokenWorldwide)
// http://localhost:5004/dashboard/getTotalNoOfLangSpokenWorldwide

router.get('/getTopMostSpokenLangWordwide', dashboardController.getTopMostSpokenLangWordwide)
// http://localhost:5004/dashboard/getTopMostSpokenLangWordwide

router.get('/getCountriesGDPPerCapita', dashboardController.getCountriesGDPPerCapita)
// http://localhost:5004/dashboard/getCountriesGDPPerCapita

router.get('/getAveLifeOfAllCountries', dashboardController.getAveLifeOfAllCountries)
// http://localhost:5004/dashboard/getAveLifeOfAllCountries

router.get('/getCounteriesHighestLifeExpectancy', dashboardController.getCounteriesHighestLifeExpectancy)
// http://localhost:5004/dashboard/getCounteriesHighestLifeExpectancy

router.get('/getCountriesLowestLifeExpectancy', dashboardController.getCountriesLowestLifeExpectancy)
// http://localhost:5004/dashboard/getCountriesLowestLifeExpectancy

router.get('/getInfoAboutSpecificCity/:cityName', dashboardController.getInfoAboutSpecificCity)
// http://localhost:5004/dashboard/getInfoAboutSpecificCity/Dubai

router.get('/getLargestCitiesByPopulation', dashboardController.getLargestCitiesByPopulation)
// http://localhost:5004/dashboard/getLargestCitiesByPopulation

router.get('/getTotalNoOfCitiesInDatabase', dashboardController.getTotalNoOfCitiesInDatabase)
// http://localhost:5004/dashboard/getTotalNoOfCitiesInDatabase

module.exports = router

