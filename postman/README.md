# API testing with Postman

1. Start the backend (npm start in backendB).
2. In Postman choose Import and select MediCare_HMS.postman_collection.json.
3. In the collection Variables tab set adminEmail and adminPassword to an existing admin account.
4. Make sure at least one doctor account exists.
5. Run the collection with the Collection Runner. All 19 requests should pass.

Requests marked must fail check that bad input, double bookings and logged-out access are rejected.
