import Array "mo:core/Array";

actor {
  type Artist = {
    id : Nat;
    name : Text;
    birthplace : Text;
    lat : Float;
    lon : Float;
    birthYear : Nat;
    genre : Text;
  };

  let artists : [Artist] = [
    // North America
    {
      id = 1;
      name = "Elvis Presley";
      birthplace = "Tupelo, Mississippi, USA";
      lat = 34.2576;
      lon = -88.7034;
      birthYear = 1935;
      genre = "Rock & Roll";
    },
    {
      id = 2;
      name = "Michael Jackson";
      birthplace = "Gary, Indiana, USA";
      lat = 41.5934;
      lon = -87.3464;
      birthYear = 1958;
      genre = "Pop";
    },
    {
      id = 3;
      name = "Madonna";
      birthplace = "Bay City, Michigan, USA";
      lat = 43.5945;
      lon = -83.8889;
      birthYear = 1958;
      genre = "Pop";
    },
    {
      id = 4;
      name = "Jay-Z";
      birthplace = "Brooklyn, New York, USA";
      lat = 40.6782;
      lon = -73.9442;
      birthYear = 1969;
      genre = "Hip-Hop";
    },
    {
      id = 5;
      name = "Bob Dylan";
      birthplace = "Duluth, Minnesota, USA";
      lat = 46.7867;
      lon = -92.1005;
      birthYear = 1941;
      genre = "Folk/Rock";
    },
    {
      id = 6;
      name = "Beyoncé";
      birthplace = "Houston, Texas, USA";
      lat = 29.7604;
      lon = -95.3698;
      birthYear = 1981;
      genre = "R&B/Pop";
    },
    {
      id = 7;
      name = "Miles Davis";
      birthplace = "Alton, Illinois, USA";
      lat = 38.8906;
      lon = -90.1843;
      birthYear = 1926;
      genre = "Jazz";
    },
    {
      id = 8;
      name = "Johnny Cash";
      birthplace = "Kingsland, Arkansas, USA";
      lat = 33.8673;
      lon = -92.2957;
      birthYear = 1932;
      genre = "Country";
    },
    {
      id = 9;
      name = "Aretha Franklin";
      birthplace = "Memphis, Tennessee, USA";
      lat = 35.1495;
      lon = -90.0490;
      birthYear = 1942;
      genre = "Soul";
    },
    {
      id = 10;
      name = "Kanye West";
      birthplace = "Atlanta, Georgia, USA";
      lat = 33.7490;
      lon = -84.3880;
      birthYear = 1977;
      genre = "Hip-Hop";
    },
    // South America
    {
      id = 11;
      name = "Caetano Veloso";
      birthplace = "Santo Amaro, Bahia, Brazil";
      lat = -12.5489;
      lon = -38.7111;
      birthYear = 1942;
      genre = "Tropicalia";
    },
    {
      id = 12;
      name = "Shakira";
      birthplace = "Barranquilla, Colombia";
      lat = 10.9639;
      lon = -74.7964;
      birthYear = 1977;
      genre = "Pop/Latin";
    },
    {
      id = 13;
      name = "Mercedes Sosa";
      birthplace = "San Miguel de Tucumán, Argentina";
      lat = -26.8321;
      lon = -65.2126;
      birthYear = 1935;
      genre = "Folk";
    },
    // Europe
    {
      id = 14;
      name = "The Beatles (John Lennon)";
      birthplace = "Liverpool, UK";
      lat = 53.4084;
      lon = -2.9916;
      birthYear = 1940;
      genre = "Rock";
    },
    {
      id = 15;
      name = "David Bowie";
      birthplace = "Brixton, London, UK";
      lat = 51.4653;
      lon = -0.1167;
      birthYear = 1947;
      genre = "Rock";
    },
    {
      id = 16;
      name = "ABBA (Agnetha Fältskog)";
      birthplace = "Jönköping, Sweden";
      lat = 57.7815;
      lon = 14.1562;
      birthYear = 1950;
      genre = "Pop";
    },
    {
      id = 17;
      name = "Edith Piaf";
      birthplace = "Paris, France";
      lat = 48.8566;
      lon = 2.3522;
      birthYear = 1915;
      genre = "Chanson";
    },
    {
      id = 18;
      name = "Freddie Mercury";
      birthplace = "Stone Town, Zanzibar";
      lat = -6.1659;
      lon = 39.2026;
      birthYear = 1946;
      genre = "Rock";
    },
    {
      id = 19;
      name = "Ludwig van Beethoven";
      birthplace = "Bonn, Germany";
      lat = 50.7374;
      lon = 7.0982;
      birthYear = 1770;
      genre = "Classical";
    },
    {
      id = 20;
      name = "Wolfgang Amadeus Mozart";
      birthplace = "Salzburg, Austria";
      lat = 47.8095;
      lon = 13.0550;
      birthYear = 1756;
      genre = "Classical";
    },
    {
      id = 21;
      name = "Björk";
      birthplace = "Reykjavik, Iceland";
      lat = 64.1466;
      lon = -21.9426;
      birthYear = 1965;
      genre = "Electronic/Pop";
    },
    {
      id = 22;
      name = "Serge Gainsbourg";
      birthplace = "Paris, France";
      lat = 48.8566;
      lon = 2.3522;
      birthYear = 1928;
      genre = "Chanson";
    },
    {
      id = 23;
      name = "Enya";
      birthplace = "Gweedore, Ireland";
      lat = 55.0667;
      lon = -8.2375;
      birthYear = 1961;
      genre = "New Age";
    },
    // Africa
    {
      id = 24;
      name = "Fela Kuti";
      birthplace = "Abeokuta, Nigeria";
      lat = 7.1608;
      lon = 3.3483;
      birthYear = 1938;
      genre = "Afrobeat";
    },
    {
      id = 25;
      name = "Miriam Makeba";
      birthplace = "Johannesburg, South Africa";
      lat = -26.2041;
      lon = 28.0473;
      birthYear = 1932;
      genre = "World";
    },
    {
      id = 26;
      name = "Youssou N'Dour";
      birthplace = "Dakar, Senegal";
      lat = 14.7167;
      lon = -17.4677;
      birthYear = 1959;
      genre = "World";
    },
    {
      id = 27;
      name = "Salif Keita";
      birthplace = "Djoliba, Mali";
      lat = 12.1384;
      lon = -8.4016;
      birthYear = 1949;
      genre = "World";
    },
    {
      id = 28;
      name = "Angélique Kidjo";
      birthplace = "Ouidah, Benin";
      lat = 6.3668;
      lon = 2.0853;
      birthYear = 1960;
      genre = "World";
    },
    // Asia
    {
      id = 29;
      name = "Kishore Kumar";
      birthplace = "Khandwa, India";
      lat = 21.8315;
      lon = 76.3497;
      birthYear = 1929;
      genre = "Bollywood";
    },
    {
      id = 30;
      name = "Teresa Teng";
      birthplace = "Yunlin, Taiwan";
      lat = 23.7092;
      lon = 120.4314;
      birthYear = 1953;
      genre = "Pop";
    },
    {
      id = 31;
      name = "Seiji Ozawa";
      birthplace = "Shenyang, China";
      lat = 41.8057;
      lon = 123.4315;
      birthYear = 1935;
      genre = "Classical";
    },
    {
      id = 32;
      name = "Norah Jones";
      birthplace = "Brooklyn, New York, USA";
      lat = 40.6782;
      lon = -73.9442;
      birthYear = 1979;
      genre = "Jazz/Pop";
    },
    {
      id = 33;
      name = "BTS (Kim Nam-joon)";
      birthplace = "Ilsan, South Korea";
      lat = 37.6791;
      lon = 126.7665;
      birthYear = 1994;
      genre = "K-Pop";
    },
    {
      id = 34;
      name = "Ravi Shankar";
      birthplace = "Varanasi, India";
      lat = 25.3176;
      lon = 82.9739;
      birthYear = 1920;
      genre = "Classical/Indian";
    },
    // Oceania
    {
      id = 35;
      name = "Savage (Demetrius Savelio)";
      birthplace = "South Auckland, New Zealand";
      lat = -36.9639;
      lon = 174.8387;
      birthYear = 1981;
      genre = "Hip-Hop";
    },
    {
      id = 36;
      name = "Sia";
      birthplace = "Adelaide, Australia";
      lat = -34.9285;
      lon = 138.6007;
      birthYear = 1975;
      genre = "Pop";
    },
    {
      id = 37;
      name = "Gotye";
      birthplace = "Bruges, Belgium";
      lat = 51.2093;
      lon = 3.2247;
      birthYear = 1980;
      genre = "Alternative";
    },
    // Additional Artists (to reach ~60)
    {
      id = 38;
      name = "Ella Fitzgerald";
      birthplace = "Newport News, Virginia, USA";
      lat = 36.9788;
      lon = -76.4280;
      birthYear = 1917;
      genre = "Jazz";
    },
    {
      id = 39;
      name = "Prince";
      birthplace = "Minneapolis, Minnesota, USA";
      lat = 44.9778;
      lon = -93.2650;
      birthYear = 1958;
      genre = "Pop/Funk";
    },
    {
      id = 40;
      name = "Whitney Houston";
      birthplace = "Newark, New Jersey, USA";
      lat = 40.7357;
      lon = -74.1724;
      birthYear = 1963;
      genre = "R&B/Pop";
    },
    {
      id = 41;
      name = "Kurt Cobain";
      birthplace = "Aberdeen, Washington, USA";
      lat = 46.9754;
      lon = -123.8157;
      birthYear = 1967;
      genre = "Rock";
    },
    {
      id = 42;
      name = "Mariah Carey";
      birthplace = "Huntington, New York, USA";
      lat = 40.8682;
      lon = -73.4257;
      birthYear = 1969;
      genre = "Pop/R&B";
    },
    {
      id = 43;
      name = "Eminem";
      birthplace = "St. Joseph, Missouri, USA";
      lat = 39.7675;
      lon = -94.8467;
      birthYear = 1972;
      genre = "Hip-Hop";
    },
    {
      id = 44;
      name = "Celine Dion";
      birthplace = "Charlemagne, Quebec, Canada";
      lat = 45.7167;
      lon = -73.4833;
      birthYear = 1968;
      genre = "Pop";
    },
    {
      id = 45;
      name = "Bob Marley";
      birthplace = "Nine Mile, Jamaica";
      lat = 18.2728;
      lon = -77.3621;
      birthYear = 1945;
      genre = "Reggae";
    },
    {
      id = 46;
      name = "Paco de Lucía";
      birthplace = "Algeciras, Spain";
      lat = 36.1408;
      lon = -5.4562;
      birthYear = 1947;
      genre = "Flamenco";
    },
    {
      id = 47;
      name = "Ed Sheeran";
      birthplace = "Halifax, UK";
      lat = 53.7284;
      lon = -1.8575;
      birthYear = 1991;
      genre = "Pop";
    },
    {
      id = 48;
      name = "Bruno Mars";
      birthplace = "Honolulu, Hawaii, USA";
      lat = 21.3069;
      lon = -157.8583;
      birthYear = 1985;
      genre = "Pop/R&B";
    },
    {
      id = 49;
      name = "Adele";
      birthplace = "Tottenham, London, UK";
      lat = 51.5886;
      lon = -0.0722;
      birthYear = 1988;
      genre = "Pop/Soul";
    },
    {
      id = 50;
      name = "Lady Gaga";
      birthplace = "New York City, New York, USA";
      lat = 40.7128;
      lon = -74.0060;
      birthYear = 1986;
      genre = "Pop";
    },
    {
      id = 51;
      name = "Justin Bieber";
      birthplace = "London, Ontario, Canada";
      lat = 42.9849;
      lon = -81.2453;
      birthYear = 1994;
      genre = "Pop";
    },
    {
      id = 52;
      name = "Rihanna";
      birthplace = "Saint Michael, Barbados";
      lat = 13.1339;
      lon = -59.6101;
      birthYear = 1988;
      genre = "Pop/R&B";
    },
    {
      id = 53;
      name = "Drake";
      birthplace = "Toronto, Ontario, Canada";
      lat = 43.6532;
      lon = -79.3832;
      birthYear = 1986;
      genre = "Hip-Hop";
    },
    {
      id = 54;
      name = "Shania Twain";
      birthplace = "Windsor, Ontario, Canada";
      lat = 42.3149;
      lon = -83.0364;
      birthYear = 1965;
      genre = "Country/Pop";
    },
    {
      id = 55;
      name = "Dolly Parton";
      birthplace = "Sevierville, Tennessee, USA";
      lat = 35.8681;
      lon = -83.5618;
      birthYear = 1946;
      genre = "Country";
    },
    {
      id = 56;
      name = "Snoop Dogg";
      birthplace = "Long Beach, California, USA";
      lat = 33.7701;
      lon = -118.1937;
      birthYear = 1971;
      genre = "Hip-Hop";
    },
    {
      id = 57;
      name = "Alicia Keys";
      birthplace = "New York City, New York, USA";
      lat = 40.7128;
      lon = -74.0060;
      birthYear = 1981;
      genre = "R&B/Soul";
    },
    {
      id = 58;
      name = "Ricky Martin";
      birthplace = "San Juan, Puerto Rico";
      lat = 18.4655;
      lon = -66.1057;
      birthYear = 1971;
      genre = "Pop/Latin";
    },
    {
      id = 59;
      name = "Jennifer Lopez";
      birthplace = "The Bronx, New York, USA";
      lat = 40.8448;
      lon = -73.8648;
      birthYear = 1969;
      genre = "Pop";
    },
    {
      id = 60;
      name = "Dr. Dre";
      birthplace = "Compton, California, USA";
      lat = 33.8958;
      lon = -118.2200;
      birthYear = 1965;
      genre = "Hip-Hop";
    },
  ];

  public query ({ caller }) func getArtists() : async [Artist] {
    artists;
  };

  public query ({ caller }) func getArtistsByYearRange(startYear : Nat, endYear : Nat) : async [Artist] {
    let filtered = artists.filter(
      func(a) {
        a.birthYear >= startYear and a.birthYear <= endYear
      }
    );
    filtered;
  };
};
