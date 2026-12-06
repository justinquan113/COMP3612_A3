# COMP3612_A3

## Overview

This project is an API for querying paintings, artists and galleries. The data is returned in JSON format.

## API Endpoints

| API endpoint | Description |
| --- | --- |
| `/api/paintings` | Returns JSON for all paintings |
| `/api/paintings/:id` | Returns JSON for the single painting whose painting id matches the provided id |
| `/api/paintings/gallery/:id` | Returns JSON for the paintings whose gallery id matches the provided gallery id |
| `/api/paintings/artist/:id` | Returns JSON for the paintings whose artist id matches the provided artist id |
| `/api/paintings/year/:min/:max` | Returns JSON for the paintings whose year of work falls between the two provided values (inclusive) |
| `/api/paintings/title/:text` | Returns JSON for the paintings whose title contains the provided text anywhere in it (case insensitive) |
| `/api/paintings/color/:name` | Returns JSON for the paintings having a dominant color whose name matches the provided color name (case insensitive) |
| `/api/artists` | Returns JSON for all artists |
| `/api/artists/:country` | Returns JSON for the artists whose nationality matches the provided country (case insensitive) |
| `/api/galleries` | Returns JSON for all galleries |
| `/api/galleries/:country` | Returns JSON for the galleries located in the provided country (case insensitive) |

## Test Links

- https://comp3612-a3-c8b3.onrender.com/api/paintings
- https://comp3612-a3-c8b3.onrender.com/api/paintings/433
- https://comp3612-a3-c8b3.onrender.com/api/paintings/43374534856
- https://comp3612-a3-c8b3.onrender.com/api/paintings/gallery/7
- https://comp3612-a3-c8b3.onrender.com/api/paintings/gallery/43374534856
- https://comp3612-a3-c8b3.onrender.com/api/paintings/artist/106
- https://comp3612-a3-c8b3.onrender.com/api/paintings/artist/43374534856
- https://comp3612-a3-c8b3.onrender.com/api/paintings/year/1850/1900
- https://comp3612-a3-c8b3.onrender.com/api/paintings/year/2200/2400
- https://comp3612-a3-c8b3.onrender.com/api/paintings/title/self
- https://comp3612-a3-c8b3.onrender.com/api/paintings/title/dfjkghdfkgh
- https://comp3612-a3-c8b3.onrender.com/api/paintings/color/NAPA
- https://comp3612-a3-c8b3.onrender.com/api/paintings/color/coffee%20bean
- https://comp3612-a3-c8b3.onrender.com/api/paintings/color/kcvhvxchbkcj
- https://comp3612-a3-c8b3.onrender.com/api/artists
- https://comp3612-a3-c8b3.onrender.com/api/artists/Netherlands
- https://comp3612-a3-c8b3.onrender.com/api/artists/sdfjjsdf
- https://comp3612-a3-c8b3.onrender.com/api/galleries
- https://comp3612-a3-c8b3.onrender.com/api/galleries/france
- https://comp3612-a3-c8b3.onrender.com/api/galleries/kcvhvxchbkcj


