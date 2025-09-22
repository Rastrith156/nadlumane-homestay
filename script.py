# Let me compile all the information I've gathered about Nadlumane Homestay and create structured data for the website

import json

# Compile homestay information from search results
homestay_info = {
    "name": "Nadlumane Homestay",
    "location": {
        "village": "Tripura",
        "taluk": "Mudigere", 
        "district": "Chikmagalur",
        "state": "Karnataka",
        "pincode": "577132",
        "country": "India",
        "coordinates": {
            "latitude": "13.137°N",
            "longitude": "75.606°E"
        }
    },
    "contact_details": {
        "phone": ["+91 9449500688", "+91 9449897205"],
        "email": "nadlumanehomestay@gmail.com",
        "instagram": "@nadlu_mane_homestay"
    },
    "establishment_year": "2021",
    "description": "A serene homestay nestled in the lush coffee plantations of the Western Ghats in Karnataka. Nadlumane Homestay offers a perfect getaway from city life with stunning views of green hills, coffee estates, and authentic local hospitality.",
    "amenities": [
        "Coffee Plantation Tours",
        "Spacious Rooms with Garden Views",
        "Home-cooked Traditional Meals",
        "Trekking Arrangements",
        "Parking Facility",
        "24/7 Service",
        "Nature Walks",
        "Bird Watching",
        "Peaceful Environment"
    ],
    "nearby_attractions": [
        "Ballalarayana Durga (Durgada Betta)",
        "Shankara Falls", 
        "Bettada Byraweshwara Temple",
        "Coffee Plantations",
        "Western Ghats Trekking Trails",
        "Devaramane Hills"
    ],
    "transportation": {
        "nearest_airport": {
            "name": "Mangalore International Airport (IXE)",
            "distance": "120 km",
            "travel_time": "1 hour 51 minutes"
        },
        "nearest_railway_station": {
            "name": "Sakleshpur Railway Station",
            "distance": "30 km",
            "travel_time": "45 minutes"
        },
        "nearest_bus_stand": {
            "name": "Mudigere Bus Stand",
            "distance": "14 km",
            "travel_time": "25 minutes"
        },
        "major_city_connections": {
            "bangalore": {
                "distance": "250 km",
                "travel_time": "5-6 hours"
            },
            "mangalore": {
                "distance": "120 km", 
                "travel_time": "3 hours"
            }
        }
    },
    "specialty": "Coffee plantation homestay experience in the heart of Karnataka's Western Ghats"
}

print("Nadlumane Homestay Information Compiled:")
print(json.dumps(homestay_info, indent=2))