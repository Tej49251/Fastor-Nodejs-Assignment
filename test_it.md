1. Counselor Registration	            POST /employees/register   Body: { "name": "Priya", "email": "priya@crm.com", "password": "p1" }

2. Employee Login	                    POST /employees/login	   Body: { "email": "priya@crm.com", "password": "p1" }

3. Public Form Submission	            POST /enquiries/public	   Body: { "name": "Anjali", "email": "anjali@mail.com", "courseInterest": "Data Science" }

4. Public Form Submission	            POST /enquiries/public	   Body: { "name": "Karan", "email": "karan@mail.com", "courseInterest": "Finance" }

5. Fetch Unclaimed (Initial)	        GET /enquiries/public	   Token 1 (Priya)	Checks public leads list.

6. Fetch Claimed (Initial)	            GET /enquiries/private	   Token 1 (Priya)	Checks Priya's claimed leads.

7. Successful Claim	                    PATCH /enquiries/1/claim   Token 1 (Priya)	Priya claims Anjali (ID 1).

8. Final Unclaimed List	                GET /enquiries/public	   Token 1 (Priya)	Checks public leads list again.

9. Priya's Private List	                GET /enquiries/private	   Token 1 (Priya)	Checks Priya's claimed leads.