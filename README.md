# Setup (Firebase project: mockinterview-beee3, config already add ayindi)
1. Authentication > Sign-in method > Email/Password enable undo ledo chudandi.
2. Firestore > Rules: firestore.rules lo block ni existing rules lopala add chesi Publish.
3. Folder lo `python server.py`, tarvatha http://localhost:8000 (internet kavali).

# Online pettadam
WARNING: ee project lo default hosting ki `firebase deploy` chesthe akkada unna site replace avuthundi.
Kotha hosting site vaadandi (SITE-NAME mee ishtam, unique ga undali):
1. `npm i -g firebase-tools`, `firebase login`
2. `firebase hosting:sites:create SITE-NAME`
3. Ee folder lo firebase.json create cheyandi:
   {"hosting":{"site":"SITE-NAME","public":"."}}
4. `firebase deploy --only hosting --project mockinterview-beee3`
