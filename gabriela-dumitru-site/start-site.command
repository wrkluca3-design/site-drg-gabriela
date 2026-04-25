#!/bin/bash
cd "$(dirname "$0")"
echo "🚀 Pornesc site-ul..."
npm run dev &
sleep 5
open http://localhost:3000
echo "✅ Site-ul rulează!"
echo "Închide fereastra asta pentru a opri site-ul."
wait
