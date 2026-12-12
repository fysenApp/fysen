export function expectedCityCurrency(city:string):string|null {
  switch(city.trim().toLocaleLowerCase("nb-NO")){
    case "oslo": return "NOK";
    case "københavn": case "copenhagen": return "DKK";
    case "stockholm": return "SEK";
    case "helsinki": case "helsingfors": return "EUR";
    case "reykjavík": case "reykjavik": return "ISK";
    default:return null;
  }
}
